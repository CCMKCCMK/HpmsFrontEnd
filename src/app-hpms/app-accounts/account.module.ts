import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AccountRouting } from './account.routing';
import { LoginComponent } from './login/login.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AccountsComponent } from './accounts.component';
import { ClarityModule } from '@clr/angular';
import { ChangePasswordComponent } from './change-password/change-password.component';
import { TranslateModule } from '@ngx-translate/core';

const modules = [CommonModule, FormsModule, ReactiveFormsModule, ClarityModule, RouterModule.forChild(AccountRouting), TranslateModule];
@NgModule({
  imports: modules,
  declarations: [AccountsComponent, LoginComponent, ChangePasswordComponent],
  exports: [ChangePasswordComponent]
})
export class AccountModule {}
