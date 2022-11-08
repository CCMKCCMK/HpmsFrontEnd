import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { PermissionHomeComponent } from './components/permission-home/permission-home.component';
import { RolePermissionMappingComponent } from './components/role-permission-mapping/role-permission-mapping.component';
import { RoleScreenPermissionComponent } from './components/role-screen-permission/role-screen-permission.component';
import { UserPermissionMappingComponent } from './components/user-permission-mapping/user-permission-mapping.component';
import { UserScreenPermissionComponent } from './components/user-screen-permission/user-screen-permission.component';
export const routeConfig: Routes = [
  {
    path: '',
    component: PermissionHomeComponent,
    children: [
      {
        path: '',
        redirectTo: 'upermissionHome',
        pathMatch: 'full'
      },
      { path: 'upermissionHome', component: UserPermissionMappingComponent },
      { path: 'rpermissionHome', component: RolePermissionMappingComponent },
      { path: 'userScreenPermission', component: UserScreenPermissionComponent },
      { path: 'roleScreenPermission', component: RoleScreenPermissionComponent }
    ]
  }
];
@NgModule({
  imports: [RouterModule.forChild(routeConfig)],
  exports: [RouterModule]
})
export class AppPermissionRoutingModule {}
