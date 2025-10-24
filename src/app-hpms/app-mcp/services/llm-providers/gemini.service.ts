// src/app/services/llm-providers/gemini.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { BaseLLMService, ChatMessage, LLMResponse, LLMProvider } from './base-llm.service';
import { environment } from '@environments/environment';

@Injectable({
  providedIn: 'root'
})
export class GeminiService extends BaseLLMService {
  provider: LLMProvider = {
    name: 'gemini',
    displayName: 'Google Gemini',
    models: environment.llmProviders.gemini.models
  };

  private apiKey = environment.llmProviders.gemini.apiKey;
  private baseUrl = environment.llmProviders.gemini.baseUrl;

  constructor(private http: HttpClient) {
    super();
  }

  isAvailable(): Observable<boolean> {
    return of(!!this.apiKey && this.apiKey !== 'your-gemini-api-key');
  }

  testConnection(): Observable<boolean> {
    return this.getModels().pipe(
      map(() => true),
      catchError(() => of(false))
    );
  }

  getModels(): Observable<string[]> {
    if (!this.apiKey || this.apiKey === 'your-gemini-api-key') {
      return throwError(() => new Error('Gemini API key not configured'));
    }

    return of(this.provider.models);
  }

  chat(model: string, messages: ChatMessage[]): Observable<LLMResponse> {
    if (!this.apiKey || this.apiKey === 'your-gemini-api-key') {
      return throwError(() => new Error('Gemini API key not configured'));
    }

    // Convert ChatMessage format to Gemini format
    const geminiMessages = this.convertToGeminiFormat(messages);

    const url = `${this.baseUrl}/models/${model}:generateContent?key=${this.apiKey}`;

    const payload = {
      contents: geminiMessages,
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 1000
      }
    };

    return this.http.post<any>(url, payload).pipe(
      map(response => {
        const content = response.candidates?.[0]?.content?.parts?.[0]?.text || 'No response';
        return {
          content,
          model,
          usage: {
            prompt_tokens: response.usageMetadata?.promptTokenCount || 0,
            completion_tokens: response.usageMetadata?.candidatesTokenCount || 0,
            total_tokens: response.usageMetadata?.totalTokenCount || 0
          },
          finish_reason: response.candidates?.[0]?.finishReason || 'completed'
        };
      }),
      catchError(error => {
        console.error('Gemini chat error:', error);
        return throwError(() => new Error(`Gemini Error: ${error.error?.error?.message || error.message}`));
      })
    );
  }

  private convertToGeminiFormat(messages: ChatMessage[]): any[] {
    return messages
      .filter(msg => msg.role !== 'system') // Gemini doesn't support system messages in the same way
      .map(msg => ({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: msg.content }]
      }));
  }
}
