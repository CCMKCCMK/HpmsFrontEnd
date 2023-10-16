import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Routes, RouterModule } from '@angular/router';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { AuthGuard } from './services/auth.guard';
import { GlobalConstant } from './constants/App.Constants';
import { AppLandingLayoutComponent } from './app-layout/app-landing-layout/app-landing-layout.component';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: 'login',
    loadChildren: () => import('./app-accounts/account.module').then(m => m.AccountModule),
    data: { preload: true }
  },
  {
    path: '',
    component: AppLandingLayoutComponent,
    children: [
      {
        path: GlobalConstant.hpmsDahboard,
        loadChildren: () => import('./app-dashboard/app-dashboard.module').then(m => m.AppDashboardModule),
        canActivate: [AuthGuard],
        data: { preload: true }
      },
      {
        path: GlobalConstant.hpmsAdmin,
        loadChildren: () => import('./app-admin/app-admin.module').then(m => m.AppAdminModule),
        canActivate: [AuthGuard],
        data: { preload: true }
      },
      {
        path: GlobalConstant.hpmsPermission,
        loadChildren: () => import('./app-permission/app-permission.module').then(m => m.AppPermissionModule),
        canActivate: [AuthGuard],
        data: { preload: true }
      },
      {
        path: GlobalConstant.hpmsReportDesigner,
        loadChildren: () => import('./app-reports-designer/app-text-editor-report.module').then(m => m.AppTextEditorReportModule),
        canActivate: [AuthGuard],
        data: { preload: true }
      },
      {
        path: GlobalConstant.hpmsHospitalHome,
        loadChildren: () => import('./app-hospital/app-hospital.module').then(m => m.AppHospitalModule),
        canActivate: [AuthGuard],
        data: { preload: true }
      },
      {
        path: GlobalConstant.hpmsReports,
        loadChildren: () => import('./app-hpms-report-viewer/app-hpms-report-viewer.module').then(m => m.AppHpmsReportViewerModule),
        canActivate: [AuthGuard],
        data: { preload: true }
      },
      {
        path: GlobalConstant.hpmsTemplates,
        loadChildren: () => import('./app-templates/app-templates.module').then(m => m.AppTemplatesModule),
        canActivate: [AuthGuard],
        data: { preload: true }
      },
      {
        path: GlobalConstant.hpmsPatient,
        loadChildren: () =>
          import('./app-in-patient-management/app-in-patient-management.module').then(m => m.AppInPatientManagementModule),
        canActivate: [AuthGuard],
        data: { preload: true }
      },
      {
        path: GlobalConstant.hpmsBilling,
        loadChildren: () => import('./app-billing/app-billing.module').then(m => m.AppBillingModule),
        canActivate: [AuthGuard],
        data: { preload: true }
      },
      {
        path: GlobalConstant.hpmsInventory,
        loadChildren: () => import('./app-inventory/app-inventory.module').then(m => m.AppInventoryModule),
        canActivate: [AuthGuard],
        data: { preload: true }
      },
      {
        path: GlobalConstant.hpmsWard,
        loadChildren: () => import('./app-ward-bed-management/app-ward-bed-management.module').then(m => m.AppWardBedManagementModule),
        canActivate: [AuthGuard],
        data: { preload: true }
      }
    ]
  },
  { path: 'notfound', component: PageNotFoundComponent },
  { path: '**', redirectTo: 'notfound' }
];

@NgModule({
  imports: [CommonModule, RouterModule.forRoot(routes, { useHash: true, relativeLinkResolution: 'legacy' })]
})
export class AppHpmsRoutingModule {}
