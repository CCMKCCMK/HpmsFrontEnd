import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UtilityDashboardComponent } from './utility-dashboard/utility-dashboard.component';

export const UtilityBillManagementRouting: Routes = [
  {
    path: '',
    redirectTo: 'utilitydashboard',
    pathMatch: 'full'
  },
  {
    path: 'utilitydashboard',
    component: UtilityDashboardComponent
  }
];
@NgModule({
  imports: [RouterModule.forChild(UtilityBillManagementRouting)],
  exports: [RouterModule]
})
export class AppUtilityBillManagementRoutingModule {}
