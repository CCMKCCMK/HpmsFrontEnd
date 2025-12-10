// src/app/services/llm-providers/openai-proxy.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { BaseLLMService, ChatMessage, LLMResponse, LLMProvider } from './base-llm.service';
import { environment } from '@environments/environment';

@Injectable({
  providedIn: 'root'
})
export class OpenAIProxyService extends BaseLLMService {
  provider: LLMProvider = {
    name: 'openai',
    displayName: 'OpenAI GPT (Proxy)',
    models: ['gpt-4o', 'gpt-4o-mini', 'gpt-4', 'gpt-3.5-turbo']
  };

  private baseUrl = environment.mcpServerUrl.replace('/api/mcp', '/api/openaiproxy');

  constructor(private http: HttpClient) {
    super();
  }

  isAvailable(): Observable<boolean> {
    return this.testConnection();
  }

  testConnection(): Observable<boolean> {
    return this.http.get(`${this.baseUrl}/models`).pipe(
      map(() => {
        console.log('OpenAI proxy connection successful');
        return true;
      }),
      catchError(error => {
        console.error('OpenAI proxy connection failed:', error);
        return of(false);
      })
    );
  }

  getModels(): Observable<string[]> {
    return this.http.get<any>(`${this.baseUrl}/models`).pipe(
      map(response => {
        const models = response.data?.filter((model: any) => model.id.includes('gpt')).map((model: any) => model.id) || [];
        return this.provider.models.filter(model => models.some((available: string) => available.includes(model)));
      }),
      catchError(error => {
        console.error('Failed to get models:', error);
        return of(this.provider.models);
      })
    );
  }
  chat(model: string, messages: ChatMessage[]): Observable<LLMResponse> {
    const payload = {
      model,
      messages,
      max_tokens: 1500,
      temperature: 0.7
    };

    return this.http.post<any>(`${this.baseUrl}/chat`, payload).pipe(
      map(response => {
        debugger;
        return {
          content: response.choices[0]?.message?.content || 'No response',
          model: response.model,
          usage: response.usage,
          finish_reason: response.choices[0]?.finish_reason
        };
      }),
      catchError(error => {
        console.error('OpenAI proxy chat error:', error);
        return throwError(() => new Error(`OpenAI Proxy Error: ${error.error?.error || error.message}`));
      })
    );
  }

  chatMcp(model: string, messages: ChatMessage[]): Observable<any> {
    const payload = {
      model,
      messages,
      max_tokens: 1500,
      temperature: 0.7
    };

    return this.http.post<any>(`${this.baseUrl}/debug`, payload).pipe(
      map(response => {
        debugger;
        return {
          content: response.status || 'No response',
          model: model,
          usage: {
            resourceCount: response.resourceCount || 0,
            resources_needed: response.resources || [],
            toolCount: response.toolCount || 0,
            tools_needed: response.tools || []
          },
          finish_reason: 'stop'
        };
      }),
      catchError(error => {
        console.error('OpenAI proxy chat error:', error);
        return throwError(() => new Error(`OpenAI Proxy Error: ${error.error?.error || error.message}`));
      })
    );
  }
}
