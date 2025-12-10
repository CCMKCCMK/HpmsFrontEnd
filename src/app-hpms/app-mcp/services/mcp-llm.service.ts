// src/app/services/mcp-llm.service.ts (replaces mcp-ollama.service.ts)
import { Injectable } from '@angular/core';
import { MCPResource, McpService, MCPTool } from './mcp.service';
import { ChatMessage } from './llm-providers/base-llm.service';
import { forkJoin, Observable, of } from 'rxjs';
import { LLMFactoryService, ProviderModel } from './llm-providers/llm-factory.service';
import { catchError, map, switchMap } from 'rxjs/operators';
import { ChatResponse } from '../model/ChatResponse';

@Injectable({
  providedIn: 'root'
})
export class McpLLMService {
  private availableTools: MCPTool[] = [];
  private availableResources: MCPResource[] = [];
  private isInitialized = false;

  private systemPrompt = `You are an AI assistant with access to database tools through MCP (Model Context Protocol). 

Available capabilities:
- Query databases using SQL
- Access stored resources
- Analyze data and provide insights

Instructions:
- When users ask about data, use the query_database tool with appropriate SELECT statements
- Always explain what you're doing before executing queries
- Format query results in a readable way
- If you need to query data, be specific about what you're looking for
- Only use SELECT statements for security

When you need to query the database, I will help you execute the appropriate MCP tool calls.`;

  constructor(private mcpService: McpService, private llmFactory: LLMFactoryService) {
    this.initializeServices();
  }

  private initializeServices(): void {
    // Load both tools and resources
    forkJoin({
      tools: this.mcpService.listTools(),
      resources: this.mcpService.listResources()
    }).subscribe({
      next: ({ tools, resources }) => {
        this.availableTools = tools;
        this.availableResources = resources;
        this.isInitialized = true;
        console.log('🔧 MCP Tools loaded:', tools.length);
        console.log('📚 MCP Resources loaded:', resources.length);
      },
      error: error => {
        console.error('❌ Failed to initialize MCP services:', error);
        this.isInitialized = false;
      }
    });
  }
  private loadTools(): void {
    this.mcpService.listTools().subscribe({
      next: tools => {
        this.availableTools = tools;
        this.isInitialized = true;
        console.log('Available MCP tools loaded:', tools);
      },
      error: error => {
        console.error('Failed to load tools:', error);
        this.isInitialized = false;
      }
    });
  }

  // Main chat method with full MCP integration
  handleMcpRequest(message: string, providerModel: ProviderModel, conversationHistory: ChatMessage[] = []): Observable<ChatResponse> {
    const startTime = Date.now();
    const provider = this.llmFactory.getProvider(providerModel.provider);

    if (!provider) {
      return of({
        content: `Provider ${providerModel.providerName} is not available`,
        isError: true
      });
    }

    // Create system prompt with MCP context
    return this.handleDataQuery(message, provider, providerModel, conversationHistory, startTime);
  }
  // Main chat method with full MCP integration
  chatWithMCP(message: string, providerModel: ProviderModel, conversationHistory: ChatMessage[] = []): Observable<ChatResponse> {
    const startTime = Date.now();
    const provider = this.llmFactory.getProvider(providerModel.provider);

    if (!provider) {
      return of({
        content: `Provider ${providerModel.providerName} is not available`,
        isError: true
      });
    }

    // Create system prompt with MCP context
    const systemPrompt = this.buildMCPSystemPrompt();

    // Determine if this needs MCP tools
    const needsData = this.analyzeDataNeeds(message);

    if (needsData) {
      return this.handleDataQuery(message, provider, providerModel, conversationHistory, startTime);
    } else {
      return this.handleRegularChat(message, provider, providerModel, conversationHistory, startTime, systemPrompt);
    }
  }
  private handleDataQuery(
    message: string,
    provider: any,
    providerModel: ProviderModel,
    conversationHistory: ChatMessage[],
    startTime: number
  ): Observable<ChatResponse> {
    // Step 1: Ask LLM what tools/resources it needs
    const planningPrompt = `
User asked: "${message}"

Available MCP tools:
${this.availableTools.map(t => `- ${t.name}: ${t.description}\n  Parameters: ${t.inputSchema}`).join('\n')}

Available resources:
${this.availableResources.map(r => `- ${r.name}: ${r.description}`).join('\n')}

Analyze this request and respond with a JSON object:
{
  "needs_tools": true/false,
  "tools_needed": ["tool1", "tool2"],
  "tool_parameters": {"tool1": {"param": "value"}},
  "needs_resources": true/false,
  "resources_needed": ["resource1", "resource2"],
  "reasoning": "explanation of what data is needed"
}

Respond only with the JSON object.`;

    const planningMessages: ChatMessage[] = [
      { role: 'system', content: 'You are an MCP query planner. Analyze requests and return JSON.' },
      { role: 'user', content: planningPrompt }
    ];

    return provider?.chatMcp(providerModel.model, planningMessages).pipe(
      switchMap((planResponse: any) => {
        let plan;
        try {
          // Extract JSON from response
          plan = planResponse?.usage;
        } catch (error) {
          console.error('Failed to parse planning response:', error);
          plan = { needs_tools: false, needs_resources: false };
        }

        console.log('🎯 Query plan:', plan);

        // Execute MCP calls based on plan
        const mcpCalls: Observable<any>[] = [];
        let mcpCallCount = 0;

        // Execute tools
        if (plan?.tools_needed?.length > 0) {
          plan.tools_needed.forEach((toolInfo: any) => {
            mcpCalls.push(
              this.mcpService.callTool(toolInfo?.name, {}).pipe(
                map(result => ({ type: 'tool', name: toolInfo?.name, result, success: true })),
                catchError(error => of({ type: 'tool', name: toolInfo?.name, result: error.message, success: false }))
              )
            );
            mcpCallCount++;
          });
        }

        // Execute resource reads
        if (plan?.resources_needed?.length > 0) {
          plan.resources_needed.forEach((resourceInfo: any) => {
            const resource = this.availableResources.find(r => r.name === resourceInfo?.name);
            if (resource) {
              mcpCalls.push(
                this.mcpService.readResource(resource?.uri).pipe(
                  map(result => ({ type: 'resource', name: resourceInfo?.name, result, success: true })),
                  catchError(error => of({ type: 'resource', name: resourceInfo?.name, result: error.message, success: false }))
                )
              );
              mcpCallCount++;
            }
          });
        }

        // Execute all MCP calls
        if (mcpCalls.length > 0) {
          return forkJoin(mcpCalls).pipe(
            switchMap(mcpResults => {
              // Build final prompt with MCP data
              const mcpData = mcpResults
                .map(result => {
                  if (result.success) {
                    if (result.type === 'tool') {
                      return `Tool "${result.name}" result:\n${JSON.stringify(result.result.content?.[0]?.text || result.result, null, 2)}`;
                    } else {
                      return `Resource "${result.name}":\n${result.result.text || result.result}`;
                    }
                  } else {
                    return `${result.type} "${result.name}" failed: ${result.result}`;
                  }
                })
                .join('\n\n');

              const finalMessages: ChatMessage[] = [
                { role: 'system', content: this.buildMCPSystemPrompt() },
                ...conversationHistory,
                { role: 'user', content: message },
                {
                  role: 'assistant',
                  content: `I need to access some data to answer your question. Let me check...`
                },
                {
                  role: 'user',
                  content: `Here is the data from our systems:\n\n${mcpData}\n\nNow please provide a comprehensive answer to the original question: "${message}"`
                }
              ];

              return provider.chat(providerModel.model, finalMessages).pipe(
                map((finalResponse: any) => ({
                  content: finalResponse.content,
                  isError: false,
                  toolCalls: mcpResults
                    .filter(r => r.type === 'tool')
                    .map(r => ({
                      tool: r.name,
                      arguments: plan.tool_parameters?.[r.name] || {},
                      result: r.result,
                      success: r.success,
                      duration: 0
                    })),
                  resourcesUsed: mcpResults.filter(r => r.type === 'resource').map(r => r.name),
                  metadata: {
                    provider: providerModel.providerName,
                    model: providerModel.model,
                    usage: finalResponse.usage,
                    duration: Date.now() - startTime,
                    mcpCalls: mcpCallCount
                  }
                }))
              );
            })
          );
        } else {
          // No MCP calls needed, proceed with regular chat
          return this.handleRegularChat(message, provider, providerModel, conversationHistory, startTime, this.buildMCPSystemPrompt());
        }
      }),
      catchError(error => {
        console.error('❌ Data query error:', error);
        return of({
          content: `Sorry, I encountered an error while accessing the data: ${error.message}`,
          isError: true,
          metadata: {
            provider: providerModel.providerName,
            model: providerModel.model,
            duration: Date.now() - startTime
          }
        });
      })
    );
  }

  private handleRegularChat(
    message: string,
    provider: any,
    providerModel: ProviderModel,
    conversationHistory: ChatMessage[],
    startTime: number,
    systemPrompt: string
  ): Observable<ChatResponse> {
    const messages: ChatMessage[] = [{ role: 'system', content: systemPrompt }, ...conversationHistory, { role: 'user', content: message }];

    return provider.chat(providerModel.model, messages).pipe(
      map((response: any) => ({
        content: response.content,
        isError: false,
        metadata: {
          provider: providerModel.providerName,
          model: providerModel.model,
          usage: response.usage,
          duration: Date.now() - startTime,
          mcpCalls: 0
        }
      })),
      catchError(error => {
        return of({
          content: `Error: ${error.message}`,
          isError: true,
          metadata: {
            provider: providerModel.providerName,
            model: providerModel.model,
            duration: Date.now() - startTime
          }
        });
      })
    );
  }

  // Public methods for Angular components
  getAvailableModels(): Observable<ProviderModel[]> {
    return this.llmFactory.getAvailableModels();
  }

  getResources(): Observable<MCPResource[]> {
    return of(this.availableResources);
  }

  getTools(): Observable<MCPTool[]> {
    return of(this.availableTools);
  }

  getConnectionStatus(): Observable<{ mcp: boolean; llm: { [key: string]: boolean } }> {
    return this.llmFactory.testAllConnections().pipe(
      switchMap(llmStatus =>
        this.mcpService.connected$.pipe(
          map(mcpConnected => ({
            mcp: mcpConnected,
            llm: llmStatus
          }))
        )
      )
    );
  }

  isReady(): boolean {
    return this.isInitialized;
  }

  refreshMCPData(): void {
    this.initializeServices();
  }
  private buildMCPSystemPrompt(): string {
    const toolsList = this.availableTools.map(t => `- ${t.name}: ${t.description}`).join('\n');
    const resourcesList = this.availableResources.map(r => `- ${r.name}: ${r.description}`).join('\n');

    return `You are an AI assistant with access to a company's database and resources through MCP (Model Context Protocol).

## Available Database Tools:
${toolsList}

## Available Resources:
${resourcesList}

## Instructions:
1. When users ask about data, use the appropriate database tools
2. Reference company resources when relevant
3. Always explain what data you're accessing
4. Format results in a user-friendly way
5. Only use SELECT queries for security
6. Be helpful and conversational

## Example Usage:
- "Show customers" → Use search_customers tool
- "Sales this month" → Use get_order_summary tool  
- "How do I..." → Reference help resources
- "Company policy" → Reference employee_handbook resource

When you need to access data, I will execute the MCP tools for you and provide the results.`;
  }

  private analyzeDataNeeds(message: string): boolean {
    const dataKeywords = [
      // Database queries
      'show',
      'list',
      'find',
      'search',
      'count',
      'how many',
      'total',
      'customers',
      'orders',
      'sales',
      'revenue',
      'data',
      'records',

      // Resource access
      'help',
      'guide',
      'documentation',
      'policy',
      'handbook',
      'overview',
      'api',
      'schema',
      'troubleshooting',

      // Analysis
      'analyze',
      'report',
      'summary',
      'statistics',
      'metrics',

      // SQL-like terms
      'select',
      'where',
      'group',
      'order',
      'join'
    ];

    const lowerMessage = message.toLowerCase();
    return dataKeywords.some(keyword => lowerMessage.includes(keyword));
  }
  private detectDatabaseIntent(message: string): boolean {
    const keywords = [
      'query',
      'select',
      'database',
      'table',
      'data',
      'records',
      'count',
      'show me',
      'list',
      'find',
      'search',
      'get',
      'fetch',
      'retrieve',
      'resources',
      'tools',
      'sql'
    ];

    const lowerMessage = message.toLowerCase();
    return keywords.some(keyword => lowerMessage.includes(keyword));
  }

  private handleDatabaseQuery(
    message: string,
    provider: any,
    providerModel: ProviderModel,
    conversationHistory: ChatMessage[],
    startTime: number
  ): Observable<ChatResponse> {
    const queryPlanningMessage = `Based on this user request: "${message}"
    
What SQL SELECT query would be appropriate? Consider these available tables:
- Resources (columns: Id, Name, Description, Content, ContentType, CreatedAt, UpdatedAt, IsActive)
- Tools (columns: Id, Name, Description, InputSchema, CreatedAt, IsActive)

Respond with just the SQL query, nothing else. Use only SELECT statements.`;

    const planningMessages: ChatMessage[] = [
      { role: 'system', content: 'You are a SQL query generator. Generate only safe SELECT queries.' },
      { role: 'user', content: queryPlanningMessage }
    ];

    return provider.chat(providerModel.model, planningMessages).pipe(
      switchMap((queryResponse: any) => {
        const sqlQuery = queryResponse.content.trim();

        if (!sqlQuery.toLowerCase().startsWith('select')) {
          return of({
            content: 'I can only execute SELECT queries for security reasons. Please rephrase your request.',
            isError: true,
            metadata: {
              provider: providerModel.providerName,
              model: providerModel.model,
              duration: Date.now() - startTime
            }
          });
        }

        return this.mcpService.callTool('query_database', { query: sqlQuery }).pipe(
          switchMap(toolResult => {
            const explanationMessages: ChatMessage[] = [
              { role: 'system', content: this.systemPrompt },
              ...conversationHistory,
              { role: 'user', content: message },
              {
                role: 'assistant',
                content: `I executed this SQL query: ${sqlQuery}\n\nResults: ${JSON.stringify(toolResult.content[0]?.text)}`
              },
              {
                role: 'user',
                content: 'Please explain these results in a user-friendly way.'
              }
            ];

            return provider.chat(providerModel.model, explanationMessages).pipe(
              map((explanationResponse: any) => ({
                content: explanationResponse.content,
                isError: false,
                toolCalls: [{ tool: 'query_database', query: sqlQuery, result: toolResult }],
                metadata: {
                  provider: providerModel.providerName,
                  model: providerModel.model,
                  usage: explanationResponse.usage,
                  duration: Date.now() - startTime
                }
              }))
            );
          }),
          catchError(error => {
            return of({
              content: `Error executing database query: ${error.message}`,
              isError: true,
              metadata: {
                provider: providerModel.providerName,
                model: providerModel.model,
                duration: Date.now() - startTime
              }
            });
          })
        );
      }),
      catchError(error => {
        return of({
          content: `Error planning database query: ${error.message}`,
          isError: true,
          metadata: {
            provider: providerModel.providerName,
            model: providerModel.model,
            duration: Date.now() - startTime
          }
        });
      })
    );
  }

  private regularChat(
    message: string,
    provider: any,
    providerModel: ProviderModel,
    conversationHistory: ChatMessage[],
    startTime: number
  ): Observable<ChatResponse> {
    const messages: ChatMessage[] = [
      { role: 'system', content: this.systemPrompt },
      ...conversationHistory,
      { role: 'user', content: message }
    ];

    return provider.chat(providerModel.model, messages).pipe(
      map((response: any) => ({
        content: response.content,
        isError: false,
        metadata: {
          provider: providerModel.providerName,
          model: providerModel.model,
          usage: response.usage,
          duration: Date.now() - startTime
        }
      })),
      catchError(error => {
        return of({
          content: `Error: ${error.message}`,
          isError: true,
          metadata: {
            provider: providerModel.providerName,
            model: providerModel.model,
            duration: Date.now() - startTime
          }
        });
      })
    );
  }
}
