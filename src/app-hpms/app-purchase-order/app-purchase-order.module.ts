import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PurchaseOrderListComponent } from './purchase-order-list/purchase-order-list.component';
import { PurchaseOrderEntryComponent } from './purchase-order-list/purchase-order-entry/purchase-order-entry.component';
import { MedicineListComponent } from './medicine-list/medicine-list.component';
import { MedicineEntryComponent } from './medicine-list/medicine-entry/medicine-entry.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
import { PurchaseOrderDetailListComponent } from './purchase-order-list/purchase-order-detail-list/purchase-order-detail-list.component';
import { AppRichTextEditorModule } from '@shared/app-rich-text-editor.module';
import { PurchaseEnrtyMainComponent } from './purchase-order-list/purchase-enrty-main/purchase-enrty-main.component';
import { PurchaseOrderDetailsEntryComponent } from './purchase-order-list/purchase-order-details-entry/purchase-order-details-entry.component';
import { PurchaseOrderService } from './purchase-order-list/services/purchase-order.service';
import { AppPurchaseRoutingModule } from './app-purchase-order.routing.module';
import { ClarityModule } from '@clr/angular';
import { PurchaseReceiptListComponent } from './purchase-receipt-list/purchase-receipt-list.component';
import { PurchaseReceiptEnrtyMainComponent } from './purchase-receipt-list/purchase-receipt-enrty-main/purchase-receipt-enrty-main.component';
import { PurchaseReceiptService } from './purchase-receipt-list/services/purchase-receipt.service';
import { VendorDetailsComponent } from './vendor-management/vendor-details/vendor-details.component';
import { VendorManagementComponent } from './vendor-management/vendor-management.component';
import { PoPaymentComponent } from './po-payment/po-payment.component';
import { EditPoPaymentComponent } from './po-payment/edit-po-payment/edit-po-payment.component';
import { AiSupplyChainIntelligenceComponent } from './ai-supply-chain-intelligence/ai-supply-chain-intelligence.component';

const modules = [
  CommonModule,
  FormsModule,
  ClarityModule,
  ReactiveFormsModule,
  CustomControlsModule,
  AppPurchaseRoutingModule,
  AppRichTextEditorModule
];

@NgModule({
  declarations: [
    PurchaseOrderListComponent,
    PurchaseOrderEntryComponent,
    PurchaseOrderDetailListComponent,
    PurchaseEnrtyMainComponent,
    PurchaseOrderDetailsEntryComponent,
    PurchaseReceiptListComponent,
    PurchaseReceiptEnrtyMainComponent,
    PoPaymentComponent,
    EditPoPaymentComponent,
    AiSupplyChainIntelligenceComponent
  ],
  exports: [AiSupplyChainIntelligenceComponent],
  imports: modules,
  providers: [PurchaseOrderService, PurchaseReceiptService]
})
export class AppPurchaseOrderModule {}
