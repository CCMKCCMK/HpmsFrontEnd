import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { WalletHomeComponent } from './wallet-home/wallet-home.component';
export const routeConfig: Routes = [
  {
    path: '',
    component: WalletHomeComponent,
    children: [
      {
        path: '',
        redirectTo: 'wHome',
        pathMatch: 'full'
      },
      { path: 'wHome', component: WalletHomeComponent }
    ]
  }
];
@NgModule({
  imports: [RouterModule.forChild(routeConfig)],
  exports: [RouterModule]
})
export class AppPatientWalletRoutingModule {}
