import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ConfigurationHomeComponent } from './configuration-home/configuration-home.component';
import { SchedulerConfigComponent } from './scheduler-config/scheduler-config.component';
import { NotificationConfigComponent } from './notification-config/notification-config.component';
import { UserNotificationMapComponent } from './user-notification-map/user-notification-map.component';
import { NotificationEntryComponent } from './notification-config/notification-entry/notification-entry.component';
import { SchedulerEntryComponent } from './scheduler-config/scheduler-entry/scheduler-entry.component';
import { UserNotificationMapEntryComponent } from './user-notification-map/user-notification-map-entry/user-notification-map-entry.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
import { AppLayoutModule } from 'app-hpms/app-layout/app-layout.module';
import { AppConfigurationRoutingModule } from './app-configuration-routing.module';
const modules = [CommonModule, FormsModule, ReactiveFormsModule, CustomControlsModule, AppLayoutModule, AppConfigurationRoutingModule];
@NgModule({
  declarations: [
    ConfigurationHomeComponent,
    SchedulerConfigComponent,
    NotificationConfigComponent,
    UserNotificationMapComponent,
    NotificationEntryComponent,
    SchedulerEntryComponent,
    UserNotificationMapEntryComponent
  ],
  imports: modules
})
export class AppConfigurationModule {}
