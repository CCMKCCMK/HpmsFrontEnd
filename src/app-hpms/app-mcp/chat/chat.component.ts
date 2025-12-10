import { Component, OnInit, ViewChild, ElementRef, AfterViewChecked, HostListener } from '@angular/core';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { McpLLMService } from '../services/mcp-llm.service';
import { ChatResponse } from '../model/ChatResponse';
import { ProviderModel } from '../services/llm-providers/llm-factory.service';
import { ChatMessage } from '../services/llm-providers/base-llm.service';
interface ChatBubble {
  content: string;
  isUser: boolean;
  timestamp: Date;
  isLoading?: boolean;
  isError?: boolean;
  metadata?: any;
}
interface ConnectionStatus {
  mcp: boolean;
  llm: { [key: string]: boolean };
}
@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.scss']
})
export class ChatComponent implements OnInit, AfterViewChecked {
  @ViewChild('messagesContainer') private messagesContainer!: ElementRef;
  @ViewChild('chatInput') private chatInput!: ElementRef;

  messages: ChatBubble[] = [];
  currentMessage = '';
  isLoading = false;

  // Models and configuration
  // Connection status
  availableModels: ProviderModel[] = [];
  selectedModel: ProviderModel | null = null;
  // MCP data
  resources: any[] = [];
  tools: any[] = [];
  conversationHistory: ChatMessage[] = [];
  showConnectionAlert = true;

  // Update connection status
  connectionStatus: ConnectionStatus = { mcp: false, llm: {} };
  // Widget state properties
  isWidgetOpen = false;
  isMinimized = false;
  hasNewMessages = false;
  newMessageCount = 0;
  showBackdrop = false;

  constructor(private mcpLLMService: McpLLMService, private snackBarService: SnackBarService) {}

  ngOnInit(): void {
    this.loadInitialData();
    this.checkConnectionStatus();
    this.addWelcomeMessage();
  }

  ngAfterViewChecked(): void {
    this.scrollToBottom();
  }

  // Widget control methods
  toggleWidget(): void {
    this.isWidgetOpen = !this.isWidgetOpen;

    if (this.isWidgetOpen) {
      this.isMinimized = false;
      this.hasNewMessages = false;
      this.newMessageCount = 0;
      this.showBackdrop = window.innerWidth < 768; // Show backdrop on mobile

      // Add welcome message if no messages exist
      if (this.messages.length === 0) {
        this.addWelcomeMessage();
      }

      // Focus input after animation
      setTimeout(() => this.focusInput(), 300);
    } else {
      this.showBackdrop = false;
    }
  }

  closeWidget(): void {
    this.isWidgetOpen = false;
    this.showBackdrop = false;
  }

  toggleMinimize(): void {
    this.isMinimized = !this.isMinimized;

    if (!this.isMinimized) {
      setTimeout(() => this.focusInput(), 100);
    }
  }

  focusInput(): void {
    if (this.chatInput?.nativeElement && this.isWidgetOpen && !this.isMinimized) {
      this.chatInput.nativeElement.focus();
    }
  } // Check if can send message
  get canSendMessage(): boolean {
    return !!(this.selectedModel && this.connectionStatus?.mcp && this.isProviderConnected(this.selectedModel?.provider));
  }
  get enableChatButton(): boolean {
    return Boolean(this.currentMessage?.trim()) || this.isLoading || this.canSendMessage;
  }
  // Enhanced keyboard handling
  onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      if (this.canSendMessage && this.currentMessage.trim()) {
        this.sendMessage();
      }
    } else if (event.key === 'Escape') {
      if (this.isWidgetOpen) {
        if (this.isMinimized) {
          this.closeWidget();
        } else {
          this.toggleMinimize();
        }
      }
    }
  }

  // Auto-resize textarea
  autoResizeInput(): void {
    if (this.chatInput?.nativeElement) {
      const textarea = this.chatInput.nativeElement;
      textarea.style.height = 'auto';
      textarea.style.height = Math.min(textarea.scrollHeight, 80) + 'px';
    }
  }

  // Listen for window resize
  @HostListener('window:resize', ['$event'])
  onWindowResize(event: Event): void {
    this.showBackdrop = this.isWidgetOpen && window.innerWidth < 768;
  }

  private loadInitialData(): void {
    // Load available models from all providers
    this.mcpLLMService.getAvailableModels().subscribe({
      next: models => {
        this.availableModels = models;
        if (models.length > 0 && !this.selectedModel) {
          // Prefer OpenAI GPT-4 if available, otherwise first available model
          this.selectedModel = models.find(m => m.model === 'gpt-4') || models.find(m => m.provider === 'openai') || models[0];
        }
        console.log('Available models:', models);
      },
      error: error => {
        console.error('Failed to load models:', error);
        this.showAlert('Failed to load LLM providers. Check your API keys.');
      }
    });

    // Load MCP resources
    this.mcpLLMService.getResources().subscribe({
      next: resources => {
        this.resources = resources;
        console.log('Available resources:', resources);
      },
      error: error => console.error('Failed to load resources:', error)
    });

    // Load MCP tools
    this.mcpLLMService.getTools().subscribe({
      next: tools => {
        this.tools = tools;
        console.log('Available tools:', tools);
      },
      error: error => console.error('Failed to load tools:', error)
    });
  }

  private checkConnectionStatus(): void {
    this.mcpLLMService.getConnectionStatus().subscribe({
      next: status => {
        this.connectionStatus = status;

        if (!status.mcp) {
          this.showAlert('MCP Server is not connected. Please check your .NET Core server.');
        }

        const connectedProviders = Object.entries(status.llm)
          .filter(([_, connected]) => connected)
          .map(([provider, _]) => provider);

        if (connectedProviders.length === 0) {
          this.showAlert('No LLM providers are connected. Check your API keys.');
        } else {
          console.log('Connected LLM providers:', connectedProviders);
          this.showConnectionAlert = false;
        }
      },
      error: error => console.error('Failed to check connection status:', error)
    });
  }
  // Additional methods to add to your chat.component.ts

  // Helper method to group models by provider for the dropdown
  getGroupedModels(): any[] {
    const grouped = this.availableModels.reduce((acc, model) => {
      if (!acc[model.provider]) {
        acc[model.provider] = {
          name: model.provider,
          displayName: model.providerName,
          models: []
        };
      }
      acc[model.provider].models.push(model);
      return acc;
    }, {} as any);

    return Object.values(grouped);
  }

  // Get icon for each provider
  getProviderIcon(providerName: string): string {
    const iconMap: { [key: string]: string } = {
      openai: 'chat-bubble',
      deepseek: 'code',
      gemini: 'star',
      perplexity: 'search'
    };
    return iconMap[providerName] || 'cpu';
  }

  // Check if the send button should be disabled
  isSendDisabled(): boolean {
    return (
      !this.currentMessage.trim() ||
      this.isLoading ||
      !this.selectedModel ||
      !this.connectionStatus.mcp ||
      !this.isProviderConnected(this.selectedModel.provider)
    );
  }

  // Get a user-friendly model display name
  getModelDisplayName(model: ProviderModel): string {
    const providerIcons: { [key: string]: string } = {
      openai: '🤖',
      deepseek: '🧠',
      gemini: '💎',
      perplexity: '🔍'
    };

    const icon = providerIcons[model.provider] || '🤖';
    return `${icon} ${model.providerName} - ${model.model}`;
  }

  // Get provider-specific styling class
  getProviderClass(provider: string): string {
    return `provider-${provider}`;
  }

  // Check if model is currently selected
  isModelSelected(model: ProviderModel): boolean {
    return this.selectedModel?.provider === model.provider && this.selectedModel?.model === model.model;
  }

  // Get count of connected providers
  getConnectedProvidersCount(): number {
    return Object.values(this.connectionStatus.llm).filter(Boolean).length;
  }

  // Get list of connected provider names
  getConnectedProviderNames(): string[] {
    return Object.entries(this.connectionStatus.llm)
      .filter(([_, connected]) => connected)
      .map(([provider, _]) => {
        const providerNames: { [key: string]: string } = {
          openai: 'OpenAI',
          deepseek: 'DeepSeek',
          gemini: 'Gemini',
          perplexity: 'Perplexity'
        };
        return providerNames[provider] || provider;
      });
  }
  // Method to handle model selection with validation
  selectModel(model: ProviderModel): void {
    if (this.isProviderConnected(model.provider)) {
      this.selectedModel = model;
      console.log('Selected model:', model);
    } else {
      this.showAlert(`${model.providerName} is not connected. Please check your API key.`);
    }
  }

  // Method to get provider status text
  getProviderStatusText(provider: string): string {
    const connected = this.isProviderConnected(provider);
    return connected ? 'Connected' : 'Disconnected';
  }

  // Method to show provider-specific help
  showProviderHelp(provider: string): void {
    const helpMessages: { [key: string]: string } = {
      openai: 'Get your API key from: https://platform.openai.com/api-keys',
      deepseek: 'Get your API key from: https://platform.deepseek.com',
      gemini: 'Get your API key from: https://makersuite.google.com/app/apikey',
      perplexity: 'Get your API key from: https://www.perplexity.ai/settings/api'
    };

    const message = helpMessages[provider] || 'Check the provider documentation for API key information';
    this.showAlert(message);
  }
  private addWelcomeMessage(): void {
    const welcomeMessage = `Welcome to the MCP Chat Interface! 🚀

I'm connected to your .NET Core MCP server and can use multiple AI providers:
• OpenAI (ChatGPT) - GPT-4, GPT-3.5 Turbo
• DeepSeek AI - Advanced reasoning models  
• Google Gemini - Latest Google AI models
• Perplexity - Models with web search capabilities

I can help you:
• Query your database with natural language
• Access stored resources
• Execute SQL queries safely
• Analyze your data with powerful cloud AI

Try asking me something like:
• "Show me all the resources"
• "What data is in the Resources table?"
• "How many tools are available?"


Let me know what you'd like to explore!`;

    this.messages.push({
      content: welcomeMessage,
      isUser: false,
      timestamp: new Date()
    });
  }
  sendMessageToMcp(): void {
    // 🔥 HERE is where userMessage is declared and used
    const userMessage = this.currentMessage.trim();
    this.currentMessage = ''; // Clear the input
    // this.messages = [];
    // Add user message to chat
    this.messages.push({
      content: userMessage,
      isUser: true,
      timestamp: new Date()
    });
    // Add loading message
    const loadingMessage: ChatBubble = {
      content: 'Thinking...',
      isUser: false,
      timestamp: new Date(),
      isLoading: true
    };
    this.messages.push(loadingMessage);
    this.isLoading = true;
    // Call the cloud LLM service with userMessage
    this.mcpLLMService.chatWithMCP(userMessage, this.selectedModel, this.conversationHistory).subscribe({
      next: (response: ChatResponse) => {
        this.handleChatResponse(response, userMessage); // userMessage used here too
      },
      error: error => {
        this.handleChatError(error);
      }
    });
  }
  // COMPLETE sendMessage method with userMessage properly declared
  sendMessage(): void {
    if (!this.currentMessage.trim() || this.isLoading || !this.selectedModel) return;

    // 🔥 HERE is where userMessage is declared and used
    const userMessage = this.currentMessage.trim();
    this.currentMessage = ''; // Clear the input
    // this.messages = [];
    // Add user message to chat
    this.messages.push({
      content: userMessage,
      isUser: true,
      timestamp: new Date()
    });
    // Add loading message
    const loadingMessage: ChatBubble = {
      content: 'Thinking...',
      isUser: false,
      timestamp: new Date(),
      isLoading: true
    };
    this.messages.push(loadingMessage);
    this.isLoading = true;

    // Call the cloud LLM service with userMessage
    this.mcpLLMService.chatWithMCP(userMessage, this.selectedModel, this.conversationHistory).subscribe({
      next: (response: ChatResponse) => {
        this.handleChatResponse(response, userMessage); // userMessage used here too
      },
      error: error => {
        this.handleChatError(error);
      }
    });
  }

  private handleChatResponse(response: ChatResponse, userMessage: string): void {
    const loadingIndex = this.messages.findIndex(m => m.isLoading);
    if (loadingIndex > -1) {
      this.messages.splice(loadingIndex, 1);
    }

    // Enhanced message with MCP metadata
    this.messages.push({
      content: response.content,
      isUser: false,
      timestamp: new Date(),
      isError: response.isError,
      metadata: {
        ...response.metadata,
        toolCalls: response.toolCalls || [],
        resourcesUsed: response.resourcesUsed || []
      }
    });

    // Show MCP activity notification
    if (response.toolCalls && response.toolCalls.length > 0) {
      console.log(`🔧 Executed ${response.toolCalls.length} database tools`);
    }

    if (response.resourcesUsed && response.resourcesUsed.length > 0) {
      console.log(`📚 Referenced ${response.resourcesUsed.length} resources:`, response.resourcesUsed);
    }

    if (!response.isError) {
      this.conversationHistory.push({ role: 'user', content: userMessage }, { role: 'assistant', content: response.content });

      if (this.conversationHistory.length > 20) {
        this.conversationHistory = this.conversationHistory.slice(-20);
      }
    }

    this.isLoading = false;
  }

  private handleChatError(error: any): void {
    // Remove loading message
    const loadingIndex = this.messages.findIndex(m => m.isLoading);
    if (loadingIndex > -1) {
      this.messages.splice(loadingIndex, 1);
    }

    const errorMessage = error.message || 'An unknown error occurred';
    this.messages.push({
      content: `❌ Error: ${errorMessage}`,
      isUser: false,
      timestamp: new Date(),
      isError: true
    });

    this.isLoading = false;
    this.showAlert(errorMessage);
  }

  clearChat(): void {
    this.messages = [];
    this.conversationHistory = [];
    this.addWelcomeMessage();
  }
  // Enhanced message formatting to show MCP activity
  formatMessage(content: string): string {
    return (
      content
        .replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>')
        .replace(/`([^`]+)`/g, '<code>$1</code>')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/\n/g, '<br>')
        // Highlight SQL keywords
        .replace(/\b(SELECT|FROM|WHERE|COUNT|SUM|GROUP BY|ORDER BY)\b/gi, '<span class="sql-keyword">$1</span>')
        // Highlight numbers and data
        .replace(/\b(\d{1,3}(,\d{3})*(\.\d+)?)\b/g, '<span class="data-number">$1</span>')
    );
  }
  // Method to show MCP debug info
  showMCPInfo(): void {
    this.mcpLLMService.getTools().subscribe(tools => {
      console.log('Available MCP Tools:', tools);
    });

    this.mcpLLMService.getResources().subscribe(resources => {
      console.log('Available MCP Resources:', resources);
    });
  }
  private scrollToBottom(): void {
    try {
      if (this.messagesContainer) {
        const element = this.messagesContainer.nativeElement;
        element.scrollTop = element.scrollHeight;
      }
    } catch (err) {
      console.error('Error scrolling to bottom:', err);
    }
  }
  // Quick action methods
  askAboutResources(): void {
    this.currentMessage = 'Show me all available resources';
    this.sendMessage();
  }

  queryDatabase(): void {
    this.currentMessage = 'What data is in the Resources table?';
    this.sendMessage();
  }

  showTools(): void {
    this.currentMessage = 'What tools are available?';
    this.sendMessage();
  }
  getConnectionStatusIcon(service: 'mcp'): string {
    return this.connectionStatus.mcp ? 'success-standard' : 'error-standard';
  }

  getLLMConnectionStatusIcon(): string {
    const connectedCount = Object.values(this.connectionStatus.llm).filter(Boolean).length;
    return connectedCount > 0 ? 'success-standard' : 'error-standard';
  }

  getConnectionStatusText(): string {
    const mcpStatus = this.connectionStatus.mcp ? 'Connected' : 'Disconnected';
    const connectedProviders = Object.entries(this.connectionStatus.llm)
      .filter(([_, connected]) => connected)
      .map(([provider, _]) => provider);

    const llmStatus = connectedProviders.length > 0 ? `Connected (${connectedProviders.join(', ')})` : 'Disconnected';

    return `MCP: ${mcpStatus} | LLM: ${llmStatus}`;
  }

  trackByMessage(index: number, message: ChatBubble): any {
    return message.timestamp.getTime() + (message.isUser ? 'user' : 'ai');
  }

  getSendButtonTooltip(): string {
    if (!this.selectedModel) {
      return 'Please select an AI model first';
    }
    if (!this.connectionStatus.mcp) {
      return 'MCP Server disconnected';
    }

    const providerConnected = this.connectionStatus.llm[this.selectedModel.provider];
    if (!providerConnected) {
      return `${this.selectedModel.providerName} disconnected - check API key`;
    }
    if (!this.currentMessage.trim()) {
      return 'Type a message first';
    }
    if (this.isLoading) {
      return 'Processing...';
    }
    return `Send message using ${this.selectedModel.displayName} (Enter)`;
  }

  // Helper method to check if any LLM provider is connected
  hasConnectedProvider(): boolean {
    return Object.values(this.connectionStatus.llm).some(connected => connected);
  }

  // Method to get provider-specific connection status
  isProviderConnected(providerName: string): boolean {
    return this.connectionStatus.llm[providerName] || false;
  }
  // Utility methods
  refreshConnections(): void {
    this.loadInitialData();
    this.checkConnectionStatus();
    this.showError('Refreshing connections...');
  } // Add these methods to your chat.component.ts file
  private showError(message: string) {
    this.snackBarService.errorNotification('', message);
  }
  private showAlert(message: string) {
    this.snackBarService.infoNotification('', message);
  }
}
