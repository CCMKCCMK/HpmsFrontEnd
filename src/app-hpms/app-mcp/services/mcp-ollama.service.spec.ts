import { TestBed } from '@angular/core/testing';

import { McpOllamaService } from './mcp-ollama.service';

describe('McpOllamaService', () => {
  let service: McpOllamaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(McpOllamaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
