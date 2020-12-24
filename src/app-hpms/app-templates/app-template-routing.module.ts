import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { TemplateHomeComponent } from './components/template-home/template-home.component';
import { ViewLaboratoryBillTemplateComponent } from './components/view-laboratory-bill-template/view-laboratory-bill-template.component';
import { ViewMedicalBillTemplateComponent } from './components/view-medical-bill-template/view-medical-bill-template.component';
import { ViewPrescriptionTemplateComponent } from './components/view-prescription-template/view-prescription-template.component';

export const AdminRouting: Routes = [
  {
    path: '',
    component: TemplateHomeComponent,
    children: [
      {
        path: '',
        redirectTo: 'prescriptionTemplate',
        pathMatch: 'full'
      },
      { path: 'prescriptionTemplate', component: ViewPrescriptionTemplateComponent },
      { path: 'mBillTemplate', component: ViewMedicalBillTemplateComponent },
      { path: 'lBillTemplate', component: ViewLaboratoryBillTemplateComponent }
    ]
  }
];
@NgModule({
  imports: [RouterModule.forChild(AdminRouting)],
  exports: [RouterModule]
})
export class AppTemplatesRoutingModule {}
