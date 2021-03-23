import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ConfigurationHomeComponent } from './configuration-home/configuration-home.component';
export const routeConfig: Routes = [
  {
    path: '',
    component: ConfigurationHomeComponent,
    children: [
      {
        path: '',
        redirectTo: 'configSettings',
        pathMatch: 'full'
      },
      { path: 'configSettings', component: ConfigurationHomeComponent }
    ]
  }
];
@NgModule({
  imports: [RouterModule.forChild(routeConfig)],
  exports: [RouterModule]
})
export class AppConfigurationRoutingModule {}
