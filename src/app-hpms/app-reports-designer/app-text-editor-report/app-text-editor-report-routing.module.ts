import { NgModule } from '@angular/core';

import { RouterModule, Routes } from '@angular/router';
import { TextEditorReportHomeComponent } from './text-editor-report-home/text-editor-report-home.component';
export const routeConfig: Routes = [
  {
    path: '',
    component: TextEditorReportHomeComponent,
    children: [
      {
        path: '',
        redirectTo: 'textEditorReport',
        pathMatch: 'full'
      },
      { path: 'textEditorReport', component: TextEditorReportHomeComponent }
    ]
  }
];
@NgModule({
  imports: [RouterModule.forChild(routeConfig)],
  exports: [RouterModule]
})
export class AppTextEditorReportRoutingModule {}
