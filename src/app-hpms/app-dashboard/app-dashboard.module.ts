import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminDashBoardComponent } from './admin-dash-board/admin-dash-board.component';
import { DoctorDashBoardComponent } from './doctor-dash-board/doctor-dash-board.component';
import { NurseDashBoardComponent } from './nurse-dash-board/nurse-dash-board.component';
import { PatientDashBoardComponent } from './patient-dash-board/patient-dash-board.component';
import { AppJqUiWidgetsModule } from '@shared/app-jquiwidgets.module';
import { DashboardWidgetComponent } from './dashboard-widget/dashboard-widget.component';
const componentDec = [
  AdminDashBoardComponent,
  DoctorDashBoardComponent,
  NurseDashBoardComponent,
  PatientDashBoardComponent,
  DashboardWidgetComponent
];
@NgModule({
  declarations: componentDec,
  exports: componentDec,
  imports: [CommonModule, AppJqUiWidgetsModule]
})
export class AppDashboardModule {}
