import { RouterModule, Routes } from '@angular/router';
import { DashboardViewComponent } from './dashboard-view/dashboard-view.component';
import { DashboardHomeComponent } from './dashboard-home/dashboard-home.component';
import { NgModule } from '@angular/core';
export const routeConfig: Routes = [
  {
    path: '',
    component: DashboardHomeComponent,
    children: [
      {
        path: '',
        redirectTo: 'dashboardHome',
        pathMatch: 'full'
      },
      { path: 'dashboardHome', component: DashboardViewComponent }
    ]
  }
];
@NgModule({
  imports: [RouterModule.forChild(routeConfig)],
  exports: [RouterModule]
})
export class AppDashboardRoutingModule {}
