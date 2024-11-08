import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ConditionHomeComponent } from './condition-home/condition-home.component';
import { PrivacyPolicyComponent } from './privacy-policy/privacy-policy.component';
import { TermsAndConditionsComponent } from './terms-and-conditions/terms-and-conditions.component';

export const TermsConditionRouting: Routes = [
  {
    path: '',
    component: ConditionHomeComponent,

    children: [
      {
        path: '',
        redirectTo: 'privacyPolicy',
        pathMatch: 'full'
      },
      {
        path: 'termsAndCondition',
        component: TermsAndConditionsComponent
      },
      {
        path: 'privacyPolicy',
        component: PrivacyPolicyComponent
      }
    ]
  }
];
@NgModule({
  imports: [RouterModule.forChild(TermsConditionRouting)],
  exports: [RouterModule]
})
export class AppTermsConditionsRoutingModule {}
