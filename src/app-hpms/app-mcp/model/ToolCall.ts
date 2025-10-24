export interface ToolCall {
  tool: string;
  arguments: any;
  result: any;
  success: boolean;
  duration: number;
}
