import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { InventoryHomeComponent } from './inventory-home/inventory-home.component';
import { ViewLicenseRegistrationsComponent } from './view-license-registrations/view-license-registrations.component';
import { ViewInventoryTypeComponent } from './view-inventory-type/view-inventory-type.component';
import { ViewInventoryComponent } from './view-inventory/view-inventory.component';
export const routeConfig: Routes = [
  {
    path: '',
    component: InventoryHomeComponent,
    children: [
      {
        path: '',
        redirectTo: 'inventoryhome',
        pathMatch: 'full'
      },
      { path: 'inventoryhome', component: ViewInventoryComponent },
      { path: 'inventoryType', component: ViewInventoryTypeComponent },
      { path: 'licenseHome', component: ViewLicenseRegistrationsComponent }
    ]
  }
];
@NgModule({
  imports: [RouterModule.forChild(routeConfig)],
  exports: [RouterModule]
})
export class AppInventoryRoutingModule {}
