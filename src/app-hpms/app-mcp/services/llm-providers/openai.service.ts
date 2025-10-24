// src/app/services/llm-providers/openai.service.ts - Enhanced Version
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { map, catchError, tap } from 'rxjs/operators';
import { BaseLLMService, ChatMessage, LLMResponse, LLMProvider } from './base-llm.service';
import { environment } from '@environments/environment';

@Injectable({
  providedIn: 'root'
})
export class OpenAIService extends BaseLLMService {
  provider: LLMProvider = {
    name: 'openai',
    displayName: 'OpenAI GPT',
    models: environment.llmProviders.openai.models
  };

  private apiKey = this.sanitizeApiKey(environment.llmProviders.openai.apiKey);
  private baseUrl = environment.llmProviders.openai.baseUrl;

  constructor(private http: HttpClient) {
    super();
    this.validateApiKey();
  }

  private sanitizeApiKey(key: string): string {
    // Remove any whitespace, line breaks, or extra characters
    return key?.trim().replace(/\s/g, '') || '';
  }

  private validateApiKey(): void {
    if (!this.apiKey) {
      console.error('OpenAI API key is missing');
      return;
    }

    // Check if API key has the correct format
    if (!this.apiKey.startsWith('sk-')) {
      console.error('OpenAI API key should start with "sk-" or "sk-proj-"');
      return;
    }

    // Check minimum length
    if (this.apiKey.length < 50) {
      console.error('OpenAI API key appears to be too short or incomplete');
      return;
    }

    console.log('OpenAI API key format appears valid');
  }

  isAvailable(): Observable<boolean> {
    return of(this.isApiKeyValid());
  }

  private isApiKeyValid(): boolean {
    return !!(this.apiKey && this.apiKey !== 'your-openai-api-key' && this.apiKey.startsWith('sk-') && this.apiKey.length > 50);
  }

  testConnection(): Observable<boolean> {
    if (!this.isApiKeyValid()) {
      console.error('Invalid OpenAI API key format');
      return of(false);
    }

    return this.getModels().pipe(
      map(() => {
        console.log('OpenAI connection test successful');
        return true;
      }),
      catchError(error => {
        console.error('OpenAI connection test failed:', error);
        this.handleAuthError(error);
        return of(false);
      })
    );
  }

  getModels(): Observable<string[]> {
    if (!this.isApiKeyValid()) {
      return throwError(() => new Error('OpenAI API key not configured correctly'));
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.apiKey}`
    });

    return this.http.get<any>(`${this.baseUrl}/models`, { headers }).pipe(
      map(response => {
        console.log('OpenAI models retrieved successfully');

        // Filter for GPT models only
        const gptModels =
          response.data
            ?.filter(
              (model: any) => model.id.includes('gpt') && !model.id.includes('instruct') // Exclude instruct models
            )
            .map((model: any) => model.id)
            .sort() || [];

        // Return configured models that are available, or all GPT models if none configured
        return this.provider.models.length > 0
          ? this.provider.models.filter(model => gptModels.some((available: string) => available.includes(model)))
          : gptModels.slice(0, 10); // Limit to first 10 models
      }),
      catchError(error => {
        this.handleAuthError(error);
        return throwError(() => error);
      })
    );
  }

  chat(model: string, messages: ChatMessage[]): Observable<LLMResponse> {
    if (!this.isApiKeyValid()) {
      return throwError(() => new Error('OpenAI API key not configured correctly'));
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.apiKey}`,
      'Content-Type': 'application/json',
      'User-Agent': 'Angular-MCP-Client/1.0'
    });

    // Ensure we're using a valid model
    const validModel = this.validateModel(model);

    const payload = {
      model: validModel,
      messages: this.sanitizeMessages(messages),
      max_tokens: 1500,
      temperature: 0.7,
      stream: false
    };

    console.log(`Sending request to OpenAI with model: ${validModel}`);

    return this.http.post<any>(`${this.baseUrl}/chat/completions`, payload, { headers }).pipe(
      tap(response => {
        console.log('OpenAI chat response received successfully');
      }),
      map(response => ({
        content: response.choices[0]?.message?.content || 'No response generated',
        model: response.model,
        usage: response.usage,
        finish_reason: response.choices[0]?.finish_reason || 'unknown'
      })),
      catchError(error => {
        this.handleAuthError(error);
        return throwError(() => new Error(`OpenAI Error: ${this.getErrorMessage(error)}`));
      })
    );
  }

  private validateModel(model: string): string {
    // Map common model names to available ones
    const modelMap: { [key: string]: string } = {
      'gpt-4': 'gpt-4-0613',
      'gpt-4-turbo': 'gpt-4-turbo-preview',
      'gpt-3.5-turbo': 'gpt-3.5-turbo-0125'
    };

    return modelMap[model] || model;
  }

  private sanitizeMessages(messages: ChatMessage[]): ChatMessage[] {
    return messages
      .filter(msg => msg.content && msg.content.trim().length > 0)
      .map(msg => ({
        role: msg.role,
        content: msg.content.trim()
      }));
  }

  private handleAuthError(error: any): void {
    if (error.status === 401) {
      const errorDetails = error.error?.error;

      if (errorDetails?.code === 'invalid_issuer') {
        console.error('❌ OpenAI API Key Error: Invalid issuer. Please check your API key format.');
        console.error('💡 Solution: Get a fresh API key from https://platform.openai.com/api-keys');
      } else if (errorDetails?.code === 'invalid_api_key') {
        console.error('❌ OpenAI API Key Error: Invalid API key.');
        console.error('💡 Solution: Verify your API key is correct and active.');
      } else {
        console.error('❌ OpenAI Authentication Error:', errorDetails?.message || 'Unknown auth error');
      }

      console.error('🔑 Current API key format check:');
      console.error(`   - Starts with 'sk-': ${this.apiKey.startsWith('sk-')}`);
      console.error(`   - Length: ${this.apiKey.length} characters`);
      console.error(`   - Contains spaces: ${/\s/.test(this.apiKey)}`);
    }
  }

  private getErrorMessage(error: any): string {
    if (error.error?.error?.message) {
      return error.error.error.message;
    }
    if (error.message) {
      return error.message;
    }
    return 'Unknown error occurred';
  }
}
