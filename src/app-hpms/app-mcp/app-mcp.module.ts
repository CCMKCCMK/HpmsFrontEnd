import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChatComponent } from './chat/chat.component';
import { ClarityModule } from '@clr/angular';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MCPTokenInterceptor } from './providers/mcp-token-interceptor ';
import { HTTP_INTERCEPTORS } from '@angular/common/http';

@NgModule({
  declarations: [ChatComponent],
  imports: [CommonModule, ClarityModule, FormsModule, ReactiveFormsModule],
  exports: [ChatComponent],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: MCPTokenInterceptor,
      multi: true
    }
  ]
})
export class AppMcpModule {}
