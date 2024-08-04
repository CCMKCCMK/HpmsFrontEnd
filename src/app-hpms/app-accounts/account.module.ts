import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AccountRouting } from './account.routing';
import { LoginComponent } from './login/login.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AccountsComponent } from './accounts.component';
import { ClarityModule } from '@clr/angular';
import { ChangePasswordComponent } from './change-password/change-password.component';
import { ProductFeaturesComponent } from './product-features/product-features.component';

const modules = [CommonModule, FormsModule, ReactiveFormsModule, ClarityModule, RouterModule.forChild(AccountRouting)];
@NgModule({
  imports: modules,
  declarations: [AccountsComponent, LoginComponent, ChangePasswordComponent, ProductFeaturesComponent],
  exports: [ChangePasswordComponent]
})
export class AccountModule {}
