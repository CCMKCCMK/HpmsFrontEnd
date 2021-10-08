import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MedicineListComponent } from './medicine-list/medicine-list.component';
import { PurchaseOrderHomeComponent } from './purchase-order-home/purchase-order-home.component';
export const routeConfig: Routes = [
  {
    path: '',
    component: PurchaseOrderHomeComponent,
    children: [
      {
        path: '',
        redirectTo: 'purchaseOrder',
        pathMatch: 'full'
      },
      { path: 'purchaseOrder', component: PurchaseOrderHomeComponent },
      { path: 'medicineEntry', component: MedicineListComponent }
    ]
  }
];
@NgModule({
  imports: [RouterModule.forChild(routeConfig)],
  exports: [RouterModule]
})
export class AppPurchaseOrderRoutingModule {}
