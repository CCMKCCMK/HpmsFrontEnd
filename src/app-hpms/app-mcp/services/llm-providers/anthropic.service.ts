import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { BaseLLMService, ChatMessage, LLMResponse, LLMProvider } from './base-llm.service';
import { environment } from '@environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AnthropicService extends BaseLLMService {
  provider: LLMProvider = {
    name: 'anthropic',
    displayName: 'Anthropic Claude',
    models: environment.llmProviders.anthropic.models
  };

  private apiKey = environment.llmProviders.anthropic.apiKey;
  private baseUrl = environment.llmProviders.anthropic.baseUrl;

  constructor(private http: HttpClient) {
    super();
  }

  isAvailable(): Observable<boolean> {
    return of(!!this.apiKey && this.apiKey !== 'sk-ant-your-anthropic-key');
  }

  testConnection(): Observable<boolean> {
    return this.chat('claude-3-haiku-20240307', [{ role: 'user', content: 'Hi' }]).pipe(
      map(() => true),
      catchError(() => of(false))
    );
  }

  getModels(): Observable<string[]> {
    return of(this.provider.models);
  }

  chat(model: string, messages: ChatMessage[]): Observable<LLMResponse> {
    if (!this.apiKey || this.apiKey === 'sk-ant-your-anthropic-key') {
      return throwError(() => new Error('Anthropic API key not configured'));
    }

    const headers = new HttpHeaders({
      'x-api-key': this.apiKey,
      'Content-Type': 'application/json',
      'anthropic-version': '2023-06-01'
    });

    // Convert messages to Anthropic format
    const systemMessage = messages.find(m => m.role === 'system')?.content || '';
    const userMessages = messages.filter(m => m.role !== 'system');

    const payload = {
      model,
      max_tokens: 1500,
      system: systemMessage,
      messages: userMessages.map(msg => ({
        role: msg.role === 'assistant' ? 'assistant' : 'user',
        content: msg.content
      }))
    };

    return this.http.post<any>(`${this.baseUrl}/v1/messages`, payload, { headers }).pipe(
      map(response => ({
        content: response.content[0]?.text || 'No response',
        model: response.model,
        usage: response.usage,
        finish_reason: response.stop_reason
      })),
      catchError(error => {
        console.error('Anthropic chat error:', error);
        return throwError(() => new Error(`Anthropic Error: ${error.error?.error?.message || error.message}`));
      })
    );
  }
}
