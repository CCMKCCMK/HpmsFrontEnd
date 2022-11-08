import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TemplateHomeComponent } from './components/template-home/template-home.component';
import { ViewPrescriptionTemplateComponent } from './components/view-prescription-template/view-prescription-template.component';
import { PrescriptionTemplateComponent } from './components/view-prescription-template/prescription-template/prescription-template.component';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ClarityModule } from '@clr/angular';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
import { AppLayoutModule } from 'app-hpms/app-layout/app-layout.module';
import { AppTemplatesRoutingModule } from './app-template-routing.module';
import { AppHospitalModule } from 'app-hpms/app-hospital/app-hospital.module';
import { AppAdminModule } from 'app-hpms/app-admin/app-admin.module';
import { LaboratoryBillTemplateComponent } from './components/view-laboratory-bill-template/laboratory-bill-template/laboratory-bill-template.component';
import { MedicalBillTemplateComponent } from './components/view-medical-bill-template/medical-bill-template/medical-bill-template.component';
import { ViewMedicalBillTemplateComponent } from './components/view-medical-bill-template/view-medical-bill-template.component';
import { ViewLaboratoryBillTemplateComponent } from './components/view-laboratory-bill-template/view-laboratory-bill-template.component';
import { TranslateModule } from '@ngx-translate/core';
import { AppJqUiWidgetsModule } from '@shared/app-jquiwidgets.module';

@NgModule({
  declarations: [
    ViewPrescriptionTemplateComponent,
    PrescriptionTemplateComponent,
    ViewMedicalBillTemplateComponent,
    ViewLaboratoryBillTemplateComponent,
    MedicalBillTemplateComponent,
    LaboratoryBillTemplateComponent,
    TemplateHomeComponent
  ],
  imports: [
    CommonModule,
    AppLayoutModule,
    ReactiveFormsModule,
    FormsModule,
    ClarityModule,
    CustomControlsModule,
    AppTemplatesRoutingModule,
    AppHospitalModule,
    AppAdminModule,
    TranslateModule,
    AppJqUiWidgetsModule
  ]
})
export class AppTemplatesModule {}
