import { NgModule } from '@angular/core';
import { HospitalBlockComponent } from './hospital-block/hospital-block.component';
import { HospitalFloorComponent } from './hospital-floor/hospital-floor.component';
import { BedComponent } from './bed/bed.component';
import { WardComponent } from './ward/ward.component';
import { PatientBedMapComponent } from './patient-bed-map/patient-bed-map.component';
import { WardHomeComponent } from './ward-home/ward-home.component';
import { RouterModule, Routes } from '@angular/router';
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
      { path: 'wardHome', component: WardHomeComponent },
      { path: 'hospitalBlock', component: HospitalBlockComponent },
      { path: 'hospitalFloor', component: HospitalFloorComponent },
      { path: 'bed', component: BedComponent },
      { path: 'ward', component: WardComponent },
      { path: 'patientBedMap', component: PatientBedMapComponent }
    ]
  }
];
@NgModule({
  imports: [RouterModule.forChild(routeConfig)],
  exports: [RouterModule]
})
export class AppWardBedManagementRoutingModule { }
