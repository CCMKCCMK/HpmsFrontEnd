import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PurchaseOrderListComponent } from './purchase-order-list/purchase-order-list.component';
import { PurchaseOrderEntryComponent } from './purchase-order-list/purchase-order-entry/purchase-order-entry.component';
import { MedicineListComponent } from './medicine-list/medicine-list.component';
import { MedicineEntryComponent } from './medicine-list/medicine-entry/medicine-entry.component';
import { PurchaseOrderHomeComponent } from './purchase-order-home/purchase-order-home.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
import { AppPurchaseOrderRoutingModule } from './app-purchase-order-routing.module';
import { PurchaseOrderDetailsComponent } from './purchase-order-list/purchase-order-details/purchase-order-details.component';
import { PurchaseOrderDetailListComponent } from './purchase-order-list/purchase-order-detail-list/purchase-order-detail-list.component';
import { TranslateModule } from '@ngx-translate/core';
import { AppRichTextEditorModule } from '@shared/app-rich-text-editor.module';
const modules = [
  CommonModule,
  FormsModule,
  ReactiveFormsModule,
  CustomControlsModule,
  AppRichTextEditorModule,
  AppPurchaseOrderRoutingModule,
  TranslateModule
];
@NgModule({
  declarations: [
    PurchaseOrderListComponent,
    PurchaseOrderEntryComponent,
    MedicineListComponent,
    MedicineEntryComponent,
    PurchaseOrderHomeComponent,
    PurchaseOrderDetailsComponent,
    PurchaseOrderDetailListComponent
  ],
  imports: modules
})
export class AppPurchaseOrderModule {}
