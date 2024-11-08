import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TermsAndConditionsComponent } from './terms-and-conditions/terms-and-conditions.component';
import { PrivacyPolicyComponent } from './privacy-policy/privacy-policy.component';
import { ConditionHomeComponent } from './condition-home/condition-home.component';
import { AppTermsConditionsRoutingModule } from './app-terms-conditions-routing.module';

@NgModule({
  declarations: [TermsAndConditionsComponent, PrivacyPolicyComponent, ConditionHomeComponent],
  imports: [CommonModule, AppTermsConditionsRoutingModule]
})
export class AppTermsConditionsModule {}
