// import { Injectable } from '@angular/core';
// import { HttpClient, HttpErrorResponse } from '@angular/common/http';
// import { Observable, throwError, BehaviorSubject } from 'rxjs';
// import { catchError, map, timeout } from 'rxjs/operators';
// import { environment } from '@environments/environment';

// export interface ChatMessage {
//   role: 'system' | 'user' | 'assistant';
//   content: string;
// }

// export interface OllamaResponse {
//   model: string;
//   created_at: string;
//   message: ChatMessage;
//   done: boolean;
//   total_duration?: number;
//   load_duration?: number;
//   prompt_eval_count?: number;
//   prompt_eval_duration?: number;
//   eval_count?: number;
//   eval_duration?: number;
// }

// export interface OllamaModel {
//   name: string;
//   modified_at: string;
//   size: number;
//   digest: string;
// }

// @Injectable({
//   providedIn: 'root'
// })
// export class OllamaService {
//   private baseUrl = environment.ollamaUrl;

//   private connectedSubject = new BehaviorSubject<boolean>(false);
//   public connected$ = this.connectedSubject.asObservable();

//   private availableModelsSubject = new BehaviorSubject<string[]>([]);
//   public availableModels$ = this.availableModelsSubject.asObservable();

//   constructor(private http: HttpClient) {
//     this.testConnection();
//   }

//   private testConnection(): void {
//     this.getModels().subscribe({
//       next: models => {
//         this.connectedSubject.next(true);
//         console.log('Ollama connected successfully');
//       },
//       error: error => {
//         this.connectedSubject.next(false);
//         console.error('Failed to connect to Ollama:', error);
//       }
//     });
//   }

//   private handleError(error: HttpErrorResponse): Observable<never> {
//     let errorMessage = 'An unknown error occurred';

//     if (error.error instanceof ErrorEvent) {
//       errorMessage = `Client Error: ${error.error.message}`;
//     } else if (error.status === 0) {
//       errorMessage = 'Cannot connect to Ollama server. Make sure Ollama is running.';
//     } else {
//       errorMessage = `Server Error: ${error.status} - ${error.message}`;
//     }

//     console.error('Ollama Service Error:', errorMessage);
//     return throwError(() => new Error(errorMessage));
//   }

//   getModels(): Observable<string[]> {
//     return this.http.get<{ models: OllamaModel[] }>(`${this.baseUrl}/api/tags`).pipe(
//       timeout(5000),
//       map(response => {
//         const modelNames = response.models?.map(m => m.name) || [];
//         this.availableModelsSubject.next(modelNames);
//         return modelNames;
//       }),
//       catchError(this.handleError)
//     );
//   }

//   chat(model: string, messages: ChatMessage[], tools?: any[]): Observable<OllamaResponse> {
//     const payload: any = {
//       model,
//       messages,
//       stream: false,
//       options: {
//         temperature: 0.7,
//         top_p: 0.9
//       }
//     };

//     if (tools && tools.length > 0) {
//       payload.tools = tools;
//     }

//     return this.http.post<OllamaResponse>(`${this.baseUrl}/api/chat`, payload).pipe(
//       timeout(60000), // 60 second timeout
//       catchError(this.handleError)
//     );
//   }

//   generate(model: string, prompt: string, system?: string): Observable<any> {
//     const payload: any = {
//       model,
//       prompt,
//       stream: false,
//       options: {
//         temperature: 0.7
//       }
//     };

//     if (system) {
//       payload.system = system;
//     }

//     return this.http.post(`${this.baseUrl}/api/generate`, payload).pipe(timeout(60000), catchError(this.handleError));
//   }

//   checkModel(modelName: string): Observable<boolean> {
//     return this.getModels().pipe(map(models => models.includes(modelName)));
//   }

//   pullModel(modelName: string): Observable<any> {
//     return this.http.post(`${this.baseUrl}/api/pull`, { name: modelName }).pipe(catchError(this.handleError));
//   }
// }
