import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TermsAndConditionsComponent } from './terms-and-conditions/terms-and-conditions.component';
import { PrivacyPolicyComponent } from './privacy-policy/privacy-policy.component';
import { AppTermsConditionsRoutingModule } from './app-terms-conditions-routing.module';

@NgModule({
  declarations: [TermsAndConditionsComponent, PrivacyPolicyComponent],
  imports: [CommonModule, AppTermsConditionsRoutingModule]
})
export class AppTermsConditionsModule {}
