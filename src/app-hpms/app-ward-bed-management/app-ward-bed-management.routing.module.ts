import { NgModule } from '@angular/core';
import { WardHomeComponent } from './ward-home/ward-home.component';
import { RouterModule, Routes } from '@angular/router';
import { OperationTheaterComponent } from './operation-theater/operation-theater.component';
import { WardRoomsHomeComponent } from './ward-rooms-home/ward-rooms-home.component';
import { AvailablePatientsComponent } from './available-patients/available-patients.component';
export const routeConfig: Routes = [
  {
    path: '',
    component: WardHomeComponent,
    children: [
      {
        path: '',
        redirectTo: 'wardHome',
        pathMatch: 'full'
      },
      { path: 'wardHome', component: WardRoomsHomeComponent },
      { path: 'operationTheater', component: OperationTheaterComponent },
      { path: 'availablePatients', component: AvailablePatientsComponent }
    ]
  }
];
@NgModule({
  imports: [RouterModule.forChild(routeConfig)],
  exports: [RouterModule]
})
export class AppWardBedManagementRoutingModule {}
