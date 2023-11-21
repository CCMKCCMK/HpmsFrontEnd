import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { OperationTheaterComponent } from './operation-theater/operation-theater.component';
import { EditBedComponent } from './bed/edit-bed/edit-bed.component';
import { HospitalBlockComponent } from './hospital-block/hospital-block.component';
import { HospitalFloorComponent } from './hospital-floor/hospital-floor.component';
import { WardComponent } from './ward/ward.component';
import { OpscheduledPatientsComponent } from './available-patients/opscheduled-patients/opscheduled-patients.component';
import { AdmittedPatientsComponent } from './available-patients/admitted-patients/admitted-patients.component';
import { WardHomeComponent } from './ward-home/ward-home.component';
export const routeConfig: Routes = [
  {
    path: '',
    component: WardHomeComponent,
    children: [
      {
        path: '',
        redirectTo: 'hospitalBlock',
        pathMatch: 'full'
      },
      { path: 'editBed/:selectedBlock/:selectedFloor/:wardId/:maxBeds/:wardType/:chargePerDay:/:editBeds', component: EditBedComponent },
      { path: 'operationTheater', component: OperationTheaterComponent },
      { path: 'hospitalBlock', component: HospitalBlockComponent },
      { path: 'hospitalFloor', component: HospitalFloorComponent },
      { path: 'hospitalWard', component: WardComponent },
      { path: 'admittedPatients', component: AdmittedPatientsComponent },
      { path: 'operationSchedule', component: OpscheduledPatientsComponent }
    ]
  }
];
@NgModule({
  imports: [RouterModule.forChild(routeConfig)],
  exports: [RouterModule]
})
export class AppWardBedManagementRoutingModule {}
