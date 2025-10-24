// The file contents for the current environment will overwrite these during build.
// The build system defaults to the dev environment which uses `environment.ts`, but if you do
// `ng build --env=prod` then `environment.prod.ts` will be used instead.
// The list of which env maps to which file can be found in `.angular-cli.json`.

export const environment = {
  production: true,
  lockUserOnNNumberOfAttempt: 5,
  productName: 'ViGo Analytics',
  QRLabel: 'VIGO',
  version: '1.0.0',
  serverTimeoutInMilliseconds: 16000,
  bookingRefreshInterval: 60000, //Refresh every 1 minutes
  buildExternalUi: false,
  mcpServerUrl: 'http://localhost:5042/api/mcp',
  ollamaUrl: 'http://localhost:11434',
  // LLM Provider APIs
  // Get from https://platform.openai.com/api-keys
  llmProviders: {
    anthropic: {
      apiKey: 'sk-ant-your-anthropic-key', // Get from https://console.anthropic.com
      baseUrl: 'https://api.anthropic.com',
      models: ['claude-3-sonnet-20240229', 'claude-3-haiku-20240307']
    },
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
