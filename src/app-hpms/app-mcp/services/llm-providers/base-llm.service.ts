// src/app/services/llm-providers/base-llm.service.ts
import { Observable } from 'rxjs';

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface LLMResponse {
  content: string;
  model: string;
  usage?: {
    prompt_tokens?: number;
    completion_tokens?: number;
    total_tokens?: number;
  };
  finish_reason?: string;
}

export interface LLMProvider {
  name: string;
  displayName: string;
  models: string[];
}

export abstract class BaseLLMService {
  abstract provider: LLMProvider;
  abstract isAvailable(): Observable<boolean>;
  abstract getModels(): Observable<string[]>;
  abstract chat(model: string, messages: ChatMessage[]): Observable<LLMResponse>;
  abstract testConnection(): Observable<boolean>;
}
