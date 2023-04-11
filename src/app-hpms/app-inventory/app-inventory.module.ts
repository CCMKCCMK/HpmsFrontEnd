import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ViewInventoryComponent } from './view-inventory/view-inventory.component';
import { EditInventoryComponent } from './view-inventory/edit-inventory/edit-inventory.component';
import { ViewInventoryTypeComponent } from './view-inventory-type/view-inventory-type.component';
import { EditInventoryTypeComponent } from './view-inventory-type/edit-inventory-type/edit-inventory-type.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
import { AppLayoutModule } from 'app-hpms/app-layout/app-layout.module';
import { InventoryHomeComponent } from './inventory-home/inventory-home.component';
import { InventoryDetailsComponent } from './inventory-details/inventory-details.component';
import { AppInventoryRoutingModule } from './app-inventory.routing.module';
import { LicenseEntriesComponent } from './view-license-registrations/license-entries/license-entries.component';
import { ViewLicenseRegistrationsComponent } from './view-license-registrations/view-license-registrations.component';
import { TranslateModule } from '@ngx-translate/core';
import { AppRichTextEditorModule } from '@shared/app-rich-text-editor.module';
const modules = [
  CommonModule,
  FormsModule,
  ReactiveFormsModule,
  CustomControlsModule,
  AppLayoutModule,
  AppInventoryRoutingModule,
  TranslateModule,
  AppRichTextEditorModule
];
@NgModule({
  declarations: [
    InventoryHomeComponent,
    InventoryDetailsComponent,
    ViewInventoryComponent,
    EditInventoryComponent,
    ViewInventoryTypeComponent,
    EditInventoryTypeComponent,
    LicenseEntriesComponent,
    ViewLicenseRegistrationsComponent
  ],
  imports: modules
})
export class AppInventoryModule {}
