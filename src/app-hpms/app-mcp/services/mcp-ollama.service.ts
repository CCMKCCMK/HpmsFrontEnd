// import { Injectable } from '@angular/core';
// import { McpService, MCPTool } from './mcp.service';
// import { OllamaService, ChatMessage } from './ollama.service';
// import { Observable, forkJoin, of } from 'rxjs';
// import { catchError, map, switchMap } from 'rxjs/operators';
// export interface ChatResponse {
//   content: string;
//   isError: boolean;
//   toolCalls?: ToolCall[];
//   resourcesUsed?: string[];
//   metadata?: {
//     provider: string;
//     model: string;
//     usage?: any;
//     duration?: number;
//     mcpCalls?: number;
//   };
// }

// export interface ToolCall {
//   tool: string;
//   arguments: any;
//   result: any;
//   success: boolean;
//   duration: number;
// }

// @Injectable({
//   providedIn: 'root'
// })
// export class McpOllamaService {
//   private availableTools: MCPTool[] = [];
//   private isInitialized = false;

//   private systemPrompt = `You are an AI assistant with access to database tools through MCP (Model Context Protocol).

// Available capabilities:
// - Query databases using SQL
// - Access stored resources
// - Analyze data and provide insights

// Instructions:
// - When users ask about data, use the query_database tool with appropriate SELECT statements
// - Always explain what you're doing before executing queries
// - Format query results in a readable way
// - If you need to query data, be specific about what you're looking for
// - Only use SELECT statements for security

// When you need to query the database, I will help you execute the appropriate MCP tool calls.`;

//   constructor(private mcpService: McpService, private ollamaService: OllamaService) {
//     this.initializeServices();
//   }

//   private initializeServices(): void {
//     // Initialize MCP connection
//     this.mcpService.initialize().subscribe({
//       next: response => {
//         console.log('MCP initialized:', response);
//         this.loadTools();
//       },
//       error: error => {
//         console.error('MCP initialization failed:', error);
//         this.isInitialized = false;
//       }
//     });
//   }

//   private loadTools(): void {
//     this.mcpService.listTools().subscribe({
//       next: tools => {
//         this.availableTools = tools;
//         this.isInitialized = true;
//         console.log('Available MCP tools loaded:', tools);
//       },
//       error: error => {
//         console.error('Failed to load tools:', error);
//         this.isInitialized = false;
//       }
//     });
//   }

//   chatWithMCP(message: string, model: string = 'llama3.1', conversationHistory: ChatMessage[] = []): Observable<ChatResponse> {
//     // Check if this looks like a database query request
//     const needsDatabase = this.detectDatabaseIntent(message);

//     if (needsDatabase) {
//       return this.handleDatabaseQuery(message, model, conversationHistory);
//     }

//     // Regular chat without MCP tools
//     return this.regularChat(message, model, conversationHistory);
//   }

//   private detectDatabaseIntent(message: string): boolean {
//     const keywords = [
//       'query',
//       'select',
//       'database',
//       'table',
//       'data',
//       'records',
//       'count',
//       'show me',
//       'list',
//       'find',
//       'search',
//       'get',
//       'fetch',
//       'retrieve',
//       'resources',
//       'tools',
//       'sql'
//     ];

//     const lowerMessage = message.toLowerCase();
//     return keywords.some(keyword => lowerMessage.includes(keyword));
//   }

//   private handleDatabaseQuery(message: string, model: string, conversationHistory: ChatMessage[]): Observable<ChatResponse> {
//     // First, let's ask Ollama what kind of query we need
//     const queryPlanningMessage = `Based on this user request: "${message}"

// What SQL SELECT query would be appropriate? Consider these available tables:
// - Resources (columns: Id, Name, Description, Content, ContentType, CreatedAt, UpdatedAt, IsActive)
// - Tools (columns: Id, Name, Description, InputSchema, CreatedAt, IsActive)

// Respond with just the SQL query, nothing else. Use only SELECT statements.`;

//     const planningMessages: ChatMessage[] = [
//       { role: 'system', content: 'You are a SQL query generator. Generate only safe SELECT queries.' },
//       { role: 'user', content: queryPlanningMessage }
//     ];

//     return this.ollamaService.chat(model, planningMessages).pipe(
//       switchMap(queryResponse => {
//         const sqlQuery = queryResponse.message.content.trim();

//         // Validate it's a SELECT query
//         if (!sqlQuery.toLowerCase().startsWith('select')) {
//           return of({
//             content: 'I can only execute SELECT queries for security reasons. Please rephrase your request.',
//             isError: true
//           });
//         }

//         // Execute the SQL query through MCP
//         return this.mcpService.callTool('query_database', { query: sqlQuery }).pipe(
//           switchMap(toolResult => {
//             // Now ask Ollama to explain the results
//             const explanationMessages: ChatMessage[] = [
//               { role: 'system', content: this.systemPrompt },
//               ...conversationHistory,
//               { role: 'user', content: message },
//               {
//                 role: 'assistant',
//                 content: `I executed this SQL query: ${sqlQuery}\n\nResults: ${JSON.stringify(toolResult.content[0]?.text)}`
//               },
//               {
//                 role: 'user',
//                 content: 'Please explain these results in a user-friendly way.'
//               }
//             ];

//             return this.ollamaService.chat(model, explanationMessages).pipe(
//               map(explanationResponse => ({
//                 content: explanationResponse.message.content,
//                 isError: false,
//                 toolCalls: [{ tool: 'query_database', query: sqlQuery, result: toolResult }],
//                 metadata: {
//                   model: explanationResponse.model,
//                   duration: explanationResponse.total_duration
//                 }
//               }))
//             );
//           }),
//           catchError(error => {
//             return of({
//               content: `Error executing database query: ${error.message}`,
//               isError: true
//             });
//           })
//         );
//       }),
//       catchError(error => {
//         return of({
//           content: `Error planning database query: ${error.message}`,
//           isError: true
//         });
//       })
//     );
//   }

//   private regularChat(message: string, model: string, conversationHistory: ChatMessage[]): Observable<ChatResponse> {
//     const messages: ChatMessage[] = [
//       { role: 'system', content: this.systemPrompt },
//       ...conversationHistory,
//       { role: 'user', content: message }
//     ];

//     return this.ollamaService.chat(model, messages).pipe(
//       map(response => ({
//         content: response.message.content,
//         isError: false,
//         metadata: {
//           model: response.model,
//           duration: response.total_duration
//         }
//       })),
//       catchError(error => {
//         return of({
//           content: `Error: ${error.message}`,
//           isError: true
//         });
//       })
//     );
//   }

//   getAvailableModels(): Observable<string[]> {
//     return this.ollamaService.getModels();
//   }

//   getResources(): Observable<any[]> {
//     return this.mcpService.listResources().pipe(
//       catchError(error => {
//         console.error('Error loading resources:', error);
//         return of([]);
//       })
//     );
//   }

//   getTools(): Observable<MCPTool[]> {
//     return of(this.availableTools);
//   }

//   getConnectionStatus(): Observable<{ mcp: boolean; ollama: boolean }> {
//     return forkJoin({
//       mcp: this.mcpService.connected$,
//       ollama: this.ollamaService.connected$
//     });
//   }

//   isReady(): boolean {
//     return this.isInitialized;
//   }

//   // Direct MCP tool call (for advanced users)
//   callTool(toolName: string, args: any): Observable<any> {
//     return this.mcpService.callTool(toolName, args);
//   }

//   // Read a specific resource
//   readResource(uri: string): Observable<any> {
//     return this.mcpService.readResource(uri);
//   }
// }
