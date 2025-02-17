import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TransactionHistoryComponent } from './transaction-history/transaction-history.component';
import { UtilityDashboardComponent } from './utility-dashboard/utility-dashboard.component';

export const UtilityBillManagementRouting: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    component: UtilityDashboardComponent
  },
  {
    path: 'history',
    component: TransactionHistoryComponent
  }
];
@NgModule({
  imports: [RouterModule.forChild(UtilityBillManagementRouting)],
  exports: [RouterModule]
})
export class AppUtilityBillManagementRoutingModule {}
