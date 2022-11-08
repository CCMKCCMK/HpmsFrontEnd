import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PermissionHomeComponent } from './components/permission-home/permission-home.component';
import { RolePermissionMappingComponent } from './components/role-permission-mapping/role-permission-mapping.component';
import { UserPermissionMappingComponent } from './components/user-permission-mapping/user-permission-mapping.component';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppPermissionRoutingModule } from './app-permission-routing.module';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
import { AppLayoutModule } from 'app-hpms/app-layout/app-layout.module';
import { UserMappingService } from './services/user-mapping.service';
import { UserRoleMappingService } from './services/user-role-mapping.service';
import { MenuTreeService } from './services/menu-tree.service';
import { UserScreenPermissionComponent } from './components/user-screen-permission/user-screen-permission.component';
import { TranslateModule } from '@ngx-translate/core';
import { AppJqUiWidgetsModule } from '@shared/app-jquiwidgets.module';
import { RoleScreenPermissionComponent } from './components/role-screen-permission/role-screen-permission.component';

const modules = [
  CommonModule,
  FormsModule,
  ReactiveFormsModule,
  CustomControlsModule,
  AppLayoutModule,
  AppPermissionRoutingModule,
  TranslateModule,
  AppJqUiWidgetsModule
];
@NgModule({
  declarations: [
    UserPermissionMappingComponent,
    RolePermissionMappingComponent,
    PermissionHomeComponent,
    UserScreenPermissionComponent,
    RoleScreenPermissionComponent
  ],
  imports: modules,
  providers: [UserMappingService, MenuTreeService, UserRoleMappingService]
})
export class AppPermissionModule {}
