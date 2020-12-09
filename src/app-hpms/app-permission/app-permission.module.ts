import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PermissionHomeComponent } from './components/permission-home/permission-home.component';
import { RolePermissionMappingComponent } from './components/role-permission-mapping/role-permission-mapping.component';
import { UserPermissionMappingComponent } from './components/user-permission-mapping/user-permission-mapping.component';
import { TreeListComponent } from './components/tree-list/tree-list.component';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppPermissionRoutingModule } from './app-permission-routing.module';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
import { AppLayoutModule } from 'app-hpms/app-layout/app-layout.module';
import { UserMappingService } from './services/user-mapping.service';
import { UserRoleMappingService } from './services/user-role-mapping.service';
import { MenuTreeService } from './services/menu-tree.service';

const modules = [
  CommonModule,
  FormsModule,
  ReactiveFormsModule,
    CustomControlsModule,
  AppLayoutModule,
  AppPermissionRoutingModule
];
@NgModule({
  declarations: [TreeListComponent, UserPermissionMappingComponent, RolePermissionMappingComponent, PermissionHomeComponent],
  imports: modules,
  providers: [UserMappingService, MenuTreeService, UserRoleMappingService],
  exports: [TreeListComponent]
})
export class AppPermissionModule {}
