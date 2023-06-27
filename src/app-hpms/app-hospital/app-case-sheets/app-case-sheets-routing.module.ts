import { NgModule } from '@angular/core';
import { ViewCaseSheetsComponent } from './view-case-sheets/view-case-sheets.component';
import { RouterModule, Routes } from '@angular/router';
export const routeConfig: Routes = [
  {
    path: '',
    component: ViewCaseSheetsComponent,
    children: [
      {
        path: '',
        redirectTo: 'caseSheets',
        pathMatch: 'full'
      },
      { path: 'caseSheets', component: ViewCaseSheetsComponent }
    ]
  }
];
@NgModule({
  imports: [RouterModule.forChild(routeConfig)],
  exports: [RouterModule]
})
export class AppCaseSheetsRoutingModule {}
