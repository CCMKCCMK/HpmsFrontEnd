import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { LoaderComponent } from './components/loader.component';
import { LoaderInterceptor } from './interceptors/loader-interceptor';
import { ClarityModule } from '@clr/angular';

@NgModule({
  declarations: [LoaderComponent],
  imports: [CommonModule, ClarityModule],
  exports: [LoaderComponent],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: LoaderInterceptor,
      multi: true
    }
  ]
})
export class LoaderModule {}
