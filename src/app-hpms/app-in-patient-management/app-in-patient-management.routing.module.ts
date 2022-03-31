import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { InPatientHomeComponent } from './in-patient-home/in-patient-home.component';
import { ManageInPatientComponent } from './manage-in-patient/manage-in-patient.component';
export const routeConfig: Routes = [
  {
    path: '',
    component: InPatientHomeComponent,
    children: [
      {
        path: '',
        redirectTo: 'inPatientHome',
        pathMatch: 'full'
      },
      { path: 'inPatientHome', component: InPatientHomeComponent },
      { path: 'manageInPatient', component: ManageInPatientComponent }
    ]
  }
];
@NgModule({
  imports: [RouterModule.forChild(routeConfig)],
  exports: [RouterModule]
})
export class AppInPatientManagementRoutingtModule {}
