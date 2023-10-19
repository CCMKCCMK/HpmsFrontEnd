import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { PoLayoutComponent } from './po-layout/po-layout.component';
import { PurchaseOrderHomeComponent } from './purchase-order-home/purchase-order-home.component';
import { PurchaseEnrtyMainComponent } from './purchase-order-list/purchase-enrty-main/purchase-enrty-main.component';
import { PageNotFoundComponent } from 'app-hpms/page-not-found/page-not-found.component';
import { PurchaseReportComponent } from './purchase-report/purchase-report.component';
export const HospitalRouting: Routes = [
  {
    path: '',
    component: PoLayoutComponent,
    children: [
      {
        path: '',
        redirectTo: 'purchaseOrder',
        pathMatch: 'full'
      },
      {
        path: 'purchaseOrder',
        component: PurchaseOrderHomeComponent
      },
      {
        path: 'purchaseReport',
        component: PurchaseReportComponent
      },
      {
        path: 'purchaseOrder/:id',
        component: PurchaseEnrtyMainComponent
      },
      { path: 'notfound', component: PageNotFoundComponent },
      { path: '**', redirectTo: 'notfound' }
    ]
  }
];
@NgModule({
  imports: [RouterModule.forChild(HospitalRouting)],
  exports: [RouterModule]
})
export class AppPurchaseRoutingModule {}
