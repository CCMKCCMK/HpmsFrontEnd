import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { InventoryDetailsComponent } from './inventory-details/inventory-details.component';
import { InventoryHomeComponent } from './inventory-home/inventory-home.component';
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
      { path: 'inventoryhome', component: InventoryDetailsComponent }
    ]
  }
];
@NgModule({
  imports: [RouterModule.forChild(routeConfig)],
  exports: [RouterModule]
})
export class AppInventoryRoutingModule {}
