import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Observable, BehaviorSubject, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from '@environments/environment';

export interface MCPMessage {
  jsonrpc: string;
  id?: number | string;
  method?: string;
  params?: any;
  result?: any;
  error?: {
    code: number;
    message: string;
    data?: any;
  };
}

export interface MCPResource {
  uri: string;
  name: string;
  description?: string;
  mimeType?: string;
}

export interface MCPTool {
  name: string;
  description?: string;
  inputSchema: any;
}

export interface ResourceContent {
  uri: string;
  mimeType: string;
  text: string;
}

@Injectable({
  providedIn: 'root'
})
export class McpService {
  private baseUrl = environment.mcpServerUrl;
  private messageId = 0;

  private connectedSubject = new BehaviorSubject<boolean>(false);
  public connected$ = this.connectedSubject.asObservable();

  private initializationSubject = new BehaviorSubject<any>(null);
  public initialization$ = this.initializationSubject.asObservable();

  constructor(private http: HttpClient) {
    this.testConnection();
  }

  private testConnection(): void {
    this.initialize().subscribe({
      next: response => {
        this.connectedSubject.next(true);
        this.initializationSubject.next(response);
        console.log('MCP Server connected successfully');
      },
      error: error => {
        this.connectedSubject.next(false);
        console.error('Failed to connect to MCP Server:', error);
      }
    });
  }

  private getNextId(): number {
    return ++this.messageId;
  }

  private sendMessage(method: string, params?: any): Observable<MCPMessage> {
    const message: MCPMessage = {
      jsonrpc: '2.0',
      id: this.getNextId(),
      method,
      params
    };

    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      Accept: 'application/json'
    });

    return this.http.post<MCPMessage>(this.baseUrl, message, { headers }).pipe(catchError(this.handleError));
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'An unknown error occurred';

    if (error.error instanceof ErrorEvent) {
      errorMessage = `Client Error: ${error.error.message}`;
    } else {
      errorMessage = `Server Error: ${error.status} - ${error.message}`;
    }

    console.error('MCP Service Error:', errorMessage);
    return throwError(() => new Error(errorMessage));
  }

  initialize(): Observable<MCPMessage> {
    const params = {
      protocolVersion: '2024-11-05',
      capabilities: {
        resources: { subscribe: false, listChanged: false },
        tools: { listChanged: false }
      },
      clientInfo: {
        name: 'Angular MCP Client',
        version: '1.0.0'
      }
    };

    return this.sendMessage('initialize', params);
  }

  listResources(): Observable<MCPResource[]> {
    return this.sendMessage('resources/list').pipe(
      map(response => {
        if (response.error) {
          throw new Error(response.error.message);
        }
        return response.result?.resources || [];
      })
    );
  }

  readResource(uri: string): Observable<ResourceContent> {
    return this.sendMessage('resources/read', { uri }).pipe(
      map(response => {
        if (response.error) {
          throw new Error(response.error.message);
        }
        return response.result?.contents?.[0] || null;
      })
    );
  }

  listTools(): Observable<MCPTool[]> {
    return this.sendMessage('tools/list').pipe(
      map(response => {
        if (response.error) {
          throw new Error(response.error.message);
        }
        return response.result?.tools || [];
      })
    );
  }

  callTool(name: string, args: any): Observable<any> {
    return this.sendMessage('tools/call', { name, args }).pipe(
      map(response => {
        if (response.error) {
          throw new Error(response.error.message);
        }
        return response.result;
      })
    );
  }

  ping(): Observable<boolean> {
    return this.listResources().pipe(
      map(() => true),
      catchError(() => [false])
    );
  }
}
