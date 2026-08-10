import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { PurchaseEnrtyMainComponent } from './purchase-order-list/purchase-enrty-main/purchase-enrty-main.component';
import { PageNotFoundComponent } from 'app-hpms/page-not-found/page-not-found.component';
import { PurchaseReportComponent } from './purchase-report/purchase-report.component';
import { PurchaseOrderListComponent } from './purchase-order-list/purchase-order-list.component';
import { PurchaseReceiptEnrtyMainComponent } from './purchase-receipt-list/purchase-receipt-enrty-main/purchase-receipt-enrty-main.component';
import { PurchaseReceiptListComponent } from './purchase-receipt-list/purchase-receipt-list.component';
import { AiSupplyChainIntelligenceComponent } from './ai-supply-chain-intelligence/ai-supply-chain-intelligence.component';

export const HospitalRouting: Routes = [
  {
    path: '',
    redirectTo: 'purchaseOrder',
    pathMatch: 'full'
  },
  {
    path: 'aiSupplyChain',
    component: AiSupplyChainIntelligenceComponent
  },
  {
    path: 'purchaseReport',
    component: PurchaseReportComponent
  },
  {
    path: 'purchaseOrder',
    component: PurchaseOrderListComponent
  },
  {
    path: 'purchaseOrder/:id/:vendorId',
    component: PurchaseEnrtyMainComponent
  },
  {
    path: 'purchaseReceipt',
    component: PurchaseReceiptListComponent
  },
  {
    path: 'purchaseReceipt/:id/:vendorId',
    component: PurchaseReceiptEnrtyMainComponent
  },
  { path: 'notfound', component: PageNotFoundComponent },
  { path: '**', redirectTo: 'notfound' }
];
@NgModule({
  imports: [RouterModule.forChild(HospitalRouting)],
  exports: [RouterModule]
})
export class AppPurchaseRoutingModule { }
