import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PurchaseOrderListComponent } from './purchase-order-list/purchase-order-list.component';
import { PurchaseOrderEntryComponent } from './purchase-order-list/purchase-order-entry/purchase-order-entry.component';
import { MedicineListComponent } from './medicine-list/medicine-list.component';
import { MedicineEntryComponent } from './medicine-list/medicine-entry/medicine-entry.component';
import { PurchaseOrderHomeComponent } from './purchase-order-home/purchase-order-home.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
import { PurchaseOrderDetailsComponent } from './purchase-order-list/purchase-order-details/purchase-order-details.component';
import { PurchaseOrderDetailListComponent } from './purchase-order-list/purchase-order-detail-list/purchase-order-detail-list.component';
import { AppRichTextEditorModule } from '@shared/app-rich-text-editor.module';
import { PurchaseEnrtyMainComponent } from './purchase-order-list/purchase-enrty-main/purchase-enrty-main.component';
import { PurchaseOrderDetailsEntryComponent } from './purchase-order-list/purchase-order-details-entry/purchase-order-details-entry.component';
import { PurchaseOrderService } from './purchase-order-list/services/purchase-order.service';
import { PoLayoutComponent } from './po-layout/po-layout.component';
import { AppPurchaseRoutingModule } from './app-purchase-order.routing.module';
import { ClarityModule } from '@clr/angular';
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
    MedicineListComponent,
    MedicineEntryComponent,
    PurchaseOrderHomeComponent,
    PurchaseOrderDetailsComponent,
    PurchaseOrderDetailListComponent,
    PurchaseEnrtyMainComponent,
    PurchaseOrderDetailsEntryComponent,
    PoLayoutComponent
  ],
  imports: modules,
  providers: [PurchaseOrderService]
})
export class AppPurchaseOrderModule {}
