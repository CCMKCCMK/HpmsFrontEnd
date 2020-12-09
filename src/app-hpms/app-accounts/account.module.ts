import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AccountRouting } from './account.routing';
import { LoginComponent } from './login/login.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AccountsComponent } from './accounts.component';
import { ClarityModule } from '@clr/angular';

const modules = [CommonModule, FormsModule, ReactiveFormsModule, ClarityModule, RouterModule.forChild(AccountRouting)];
@NgModule({
  imports: [modules],
  declarations: [AccountsComponent, LoginComponent]
})
export class AccountModule {}
