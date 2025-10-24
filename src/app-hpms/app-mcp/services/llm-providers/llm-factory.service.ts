import { Injectable } from '@angular/core';
import { Observable, forkJoin, of } from 'rxjs';
import { map } from 'rxjs/operators';
import { BaseLLMService, LLMProvider } from './base-llm.service';
import { OpenAIService } from './openai.service';
import { DeepSeekService } from './deepseek.service';
import { GeminiService } from './gemini.service';
import { PerplexityService } from './perplexity.service';
import { OpenAIProxyService } from './OpenAIProxyService';

export interface ProviderModel {
  provider: string;
  providerName: string;
  model: string;
  displayName: string;
}

@Injectable({
  providedIn: 'root'
})
export class LLMFactoryService {
  private providers = new Map<string, BaseLLMService>();

  constructor(
    private openaiService: OpenAIService,
    private deepseekService: DeepSeekService,
    private geminiService: GeminiService,
    private perplexityService: PerplexityService,
    private openAIProxyService: OpenAIProxyService
  ) {
    //this.providers.set('openai', openaiService);
    // this.providers.set('deepseek', deepseekService);
    // this.providers.set('gemini', geminiService);
    // this.providers.set('perplexity', perplexityService);
    this.providers.set('openai', openAIProxyService);
  }

  getProvider(providerName: string): BaseLLMService | null {
    return this.providers.get(providerName) || null;
  }

  getAvailableProviders(): Observable<LLMProvider[]> {
    const providerChecks = Array.from(this.providers.entries()).map(([name, service]) =>
      service.isAvailable().pipe(map(available => (available ? service.provider : null)))
    );

    return forkJoin(providerChecks).pipe(map(results => results.filter(provider => provider !== null) as LLMProvider[]));
  }

  getAvailableModels(): Observable<ProviderModel[]> {
    return this.getAvailableProviders().pipe(
      map(providers => {
        const models: ProviderModel[] = [];

        providers.forEach(provider => {
          provider.models.forEach(model => {
            models.push({
              provider: provider.name,
              providerName: provider.displayName,
              model,
              displayName: `${provider.displayName} - ${model}`
            });
          });
        });

        return models;
      })
    );
  }

  testAllConnections(): Observable<{ [key: string]: boolean }> {
    const connectionTests = Array.from(this.providers.entries()).map(([name, service]) =>
      service.testConnection().pipe(map(connected => ({ [name]: connected })))
    );

    return forkJoin(connectionTests).pipe(map(results => Object.assign({}, ...results)));
  }
}
