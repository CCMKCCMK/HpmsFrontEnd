import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WalletHomeComponent } from './wallet-home/wallet-home.component';
import { WalletListComponent } from './wallet-list/wallet-list.component';
import { WalletDetailsComponent } from './wallet-details/wallet-details.component';
import { PatientWalletHistoryComponent } from './patient-wallet-history/patient-wallet-history.component';



@NgModule({
  declarations: [
    WalletHomeComponent,
    WalletListComponent,
    WalletDetailsComponent,
    PatientWalletHistoryComponent
  ],
  imports: [
    CommonModule
  ]
})
export class AppPatientWalletModule { }
