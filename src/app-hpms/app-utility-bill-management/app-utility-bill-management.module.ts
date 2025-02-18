import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UtilityDashboardComponent } from './utility-dashboard/utility-dashboard.component';
import { TransactionHistoryComponent } from './transaction-history/transaction-history.component';
import { TransactionFilterComponent } from './transaction-filter/transaction-filter.component';
import { TransactionFailedComponent } from './transaction-failed/transaction-failed.component';
import { PaymentDetailsComponent } from './payment-details/payment-details.component';
import { AppUtilityBillManagementRoutingModule } from './app-utility-bill-management.routing.module';
import { UtilityTypeComponent } from './utility-type/utility-type.component';
import { EditUtitlityTypeComponent } from './utility-type/edit-utitlity-type/edit-utitlity-type.component';

@NgModule({
  declarations: [
    UtilityDashboardComponent,
    TransactionHistoryComponent,
    TransactionFilterComponent,
    TransactionFailedComponent,
    PaymentDetailsComponent,
    UtilityTypeComponent,
    EditUtitlityTypeComponent
  ],
  imports: [CommonModule, AppUtilityBillManagementRoutingModule]
})
export class AppUtilityBillManagementModule {}
