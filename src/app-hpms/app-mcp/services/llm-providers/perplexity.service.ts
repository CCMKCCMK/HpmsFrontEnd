// src/app/services/llm-providers/perplexity.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { BaseLLMService, ChatMessage, LLMResponse, LLMProvider } from './base-llm.service';
import { environment } from '@environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PerplexityService extends BaseLLMService {
  provider: LLMProvider = {
    name: 'perplexity',
    displayName: 'Perplexity AI',
    models: [] //environment.llmProviders.perplexity.models
  };

  private apiKey = ''; //environment.llmProviders.perplexity.apiKey;
  private baseUrl = ''; //environment.llmProviders.perplexity.baseUrl;

  constructor(private http: HttpClient) {
    super();
  }

  isAvailable(): Observable<boolean> {
    return of(!!this.apiKey && this.apiKey !== 'your-perplexity-api-key');
  }

  testConnection(): Observable<boolean> {
    return this.getModels().pipe(
      map(() => true),
      catchError(() => of(false))
    );
  }

  getModels(): Observable<string[]> {
    if (!this.apiKey || this.apiKey === 'your-perplexity-api-key') {
      return throwError(() => new Error('Perplexity API key not configured'));
    }

    return of(this.provider.models);
  }

  chat(model: string, messages: ChatMessage[]): Observable<LLMResponse> {
    if (!this.apiKey || this.apiKey === 'your-perplexity-api-key') {
      return throwError(() => new Error('Perplexity API key not configured'));
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.apiKey}`,
      'Content-Type': 'application/json'
    });

    const payload = {
      model,
      messages,
      max_tokens: 1000,
      temperature: 0.7,
      stream: false
    };

    return this.http.post<any>(`${this.baseUrl}/chat/completions`, payload, { headers }).pipe(
      map(response => ({
        content: response.choices[0].message.content,
        model: response.model,
        usage: response.usage,
        finish_reason: response.choices[0].finish_reason
      })),
      catchError(error => {
        console.error('Perplexity chat error:', error);
        return throwError(() => new Error(`Perplexity Error: ${error.error?.error?.message || error.message}`));
      })
    );
  }
}
