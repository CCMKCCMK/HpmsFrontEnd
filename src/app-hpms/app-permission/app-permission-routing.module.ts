import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { PermissionHomeComponent } from './components/permission-home/permission-home.component';
import { RolePermissionMappingComponent } from './components/role-permission-mapping/role-permission-mapping.component';
import { UserPermissionMappingComponent } from './components/user-permission-mapping/user-permission-mapping.component';
export const AdminRouting: Routes = [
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
      { path: 'rpermissionHome', component: RolePermissionMappingComponent }
    ]
  }
];
@NgModule({
  imports: [RouterModule.forChild(AdminRouting)],
  exports: [RouterModule]
})
export class AppPermissionRoutingModule {}
