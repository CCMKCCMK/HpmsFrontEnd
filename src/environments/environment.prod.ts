export const environment = {
  production: true,
  lockUserOnNNumberOfAttempt: 5,
  productName: 'ViGo Analytics',
  QRLabel: 'VIGO',
  version: '1.0.0',
  serverTimeoutInMilliseconds: 5000,
  bookingRefreshInterval: 120000, //Refresh every 2 minutes,
  buildExternalUi: false,
  mcpServerUrl: 'http://localhost:5042/api/mcp',
  ollamaUrl: 'http://localhost:11434',
  // LLM Provider APIs
  // Get from https://platform.openai.com/api-keys
  llmProviders: {
    openai: {
      apiKey:
        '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',
      baseUrl: 'https://api.openai.com/v1',
      models: ['gpt-4o', 'gpt-4o-mini', 'gpt-4', 'gpt-3.5-turbo']
    },
    // deepseek: {
    //   apiKey: 'your-deepseek-api-key', // Get from https://platform.deepseek.com
    //   baseUrl: 'https://api.deepseek.com/v1',
    //   models: ['deepseek-chat', 'deepseek-coder']
    // },
    gemini: {
      apiKey: 'AIzaSyCSMOdMvoFcrm-0v6NCd6NIZtTEk1i19-U', // Get from https://makersuite.google.com/app/apikey
      baseUrl: 'https://generativelanguage.googleapis.com/v1beta',
      models: ['gemini-1.5-pro', 'gemini-1.5-flash']
    }
    // perplexity: {
    //   apiKey: 'your-perplexity-api-key', // Get from https://www.perplexity.ai/settings/api
    //   baseUrl: 'https://api.perplexity.ai',
    //   models: ['llama-3.1-sonar-small-128k-online', 'llama-3.1-sonar-large-128k-online']
    // }
  }
};
/*
  apiBaseUrl: 'https://shyamhospital.vinayagapolyclinic.com/api/',
  apiBaseUrl: 'https://ushahospital.vinayagapolyclinic.com/api/',
   apiBaseUrl: 'https://gopalakrishnanc-001-site1.btempurl.com/api/',
  apiBaseUrl:  https://sdlapi.vinayagapolyclinic.com/api/
*/
