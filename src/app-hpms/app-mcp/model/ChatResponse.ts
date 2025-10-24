import { ToolCall } from './ToolCall';

export interface ChatResponse {
  content: string;
  isError: boolean;
  toolCalls?: ToolCall[];
  resourcesUsed?: string[];
  metadata?: {
    provider: string;
    model: string;
    usage?: any;
    duration?: number;
    mcpCalls?: number;
  };
}
