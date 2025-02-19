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
import { UtilityMasterService } from './services/utility-master.service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
import { UtilityNewPaymentsComponent } from './utility-dashboard/utility-new-payments/utility-new-payments.component';
import { UtilityServicesComponent } from './utility-dashboard/utility-services/utility-services.component';
import { UtilityTransfersComponent } from './utility-dashboard/utility-transfers/utility-transfers.component';

@NgModule({
  declarations: [
    UtilityDashboardComponent,
    TransactionHistoryComponent,
    TransactionFilterComponent,
    TransactionFailedComponent,
    PaymentDetailsComponent,
    UtilityTypeComponent,
    EditUtitlityTypeComponent,
    UtilityNewPaymentsComponent,
    UtilityServicesComponent,
    UtilityTransfersComponent
  ],
  imports: [CommonModule, FormsModule, ReactiveFormsModule, CustomControlsModule, AppUtilityBillManagementRoutingModule],
  providers: [UtilityMasterService]
})
export class AppUtilityBillManagementModule {}
