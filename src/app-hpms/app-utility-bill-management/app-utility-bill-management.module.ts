import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UtilityDashboardComponent } from './utility-dashboard/utility-dashboard.component';
import { EditUtilityComponent } from './edit-utility/edit-utility.component';
import { TransactionHistoryComponent } from './transaction-history/transaction-history.component';
import { TransactionFilterComponent } from './transaction-filter/transaction-filter.component';
import { TransactionFailedComponent } from './transaction-failed/transaction-failed.component';
import { PaymentDetailsComponent } from './payment-details/payment-details.component';
import { AppUtilityBillManagementRoutingModule } from './app-utility-bill-management.routing.module';

@NgModule({
  declarations: [
    UtilityDashboardComponent,
    EditUtilityComponent,
    TransactionHistoryComponent,
    TransactionFilterComponent,
    TransactionFailedComponent,
    PaymentDetailsComponent
  ],
  imports: [CommonModule, AppUtilityBillManagementRoutingModule]
})
export class AppUtilityBillManagementModule {}
