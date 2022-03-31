import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Routes, RouterModule } from '@angular/router';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { AuthGuard } from './services/auth.guard';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: 'login',
    loadChildren: () => import('./app-accounts/account.module').then(m => m.AccountModule),
    data: { preload: true }
  },
  {
    path: 'hpmsAdmin',
    loadChildren: () => import('./app-admin/app-admin.module').then(m => m.AppAdminModule),
    canActivate: [AuthGuard],
    data: { preload: true }
  },
  {
    path: 'hpmsPermission',
    loadChildren: () => import('./app-permission/app-permission.module').then(m => m.AppPermissionModule),
    canActivate: [AuthGuard],
    data: { preload: true }
  },
  {
    path: 'hpmsReportDesigner',
    loadChildren: () => import('./app-reports-designer/app-report-designer.module').then(m => m.AppReportDesignerModule),
    canActivate: [AuthGuard],
    data: { preload: true }
  },
  {
    path: 'hpmsHospitalHome',
    loadChildren: () => import('./app-hospital/app-hospital.module').then(m => m.AppHospitalModule),
    canActivate: [AuthGuard],
    data: { preload: true }
  },
  {
    path: 'hpmsReports',
    loadChildren: () => import('./app-hpms-report-viewer/app-hpms-report-viewer.module').then(m => m.AppHpmsReportViewerModule),
    canActivate: [AuthGuard],
    data: { preload: true }
  },
  {
    path: 'hpmsTemplates',
    loadChildren: () => import('./app-templates/app-templates.module').then(m => m.AppTemplatesModule),
    canActivate: [AuthGuard],
    data: { preload: true }
  },
  {
    path: 'hpmsInventory',
    loadChildren: () => import('./app-inventory/app-inventory.module').then(m => m.AppInventoryModule),
    canActivate: [AuthGuard],
    data: { preload: true }
  },
  {
    path: 'hpmsDoctor',
    loadChildren: () => import('./app-doctor/app-doctor.module').then(m => m.AppDoctorModule),
    canActivate: [AuthGuard],
    data: { preload: true }
  },
  {
    path: 'hpmsInPatient',
    loadChildren: () => import('./app-in-patient-management/app-in-patient-management.module').then(m => m.AppInPatientManagementModule),
    canActivate: [AuthGuard],
    data: { preload: true }
  },
  {
    path: 'hpmsWard',
    loadChildren: () => import('./app-ward-bed-management/app-ward-bed-management.module').then(m => m.AppWardBedManagementModule),
    canActivate: [AuthGuard],
    data: { preload: true }
  },
  { path: 'notfound', component: PageNotFoundComponent },
  { path: '**', redirectTo: 'notfound' }
];

@NgModule({
  imports: [CommonModule, RouterModule.forRoot(routes, { useHash: true, relativeLinkResolution: 'legacy' })]
})
export class AppHpmsRoutingModule {}
