import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThermalPrintModule } from 'ng-thermal-print';
import { ThermalPrintLayoutComponent } from './thermal-print-layout/thermal-print-layout.component';

@NgModule({
  imports: [CommonModule, ThermalPrintModule],
  exports: [ThermalPrintModule, ThermalPrintLayoutComponent],
  declarations: [ThermalPrintLayoutComponent]
})
export class ThermalPrintingModule {}
