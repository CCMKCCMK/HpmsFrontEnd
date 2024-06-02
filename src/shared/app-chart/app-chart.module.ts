import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgApexchartsModule } from 'ng-apexcharts';
import { HpmsPieChartComponent } from './hpms-pie-chart/hpms-pie-chart.component';
import { ColumnChartComponent } from './column-chart/column-chart.component';
const declarations = [HpmsPieChartComponent, ColumnChartComponent];
@NgModule({
  declarations: declarations,
  imports: [CommonModule, NgApexchartsModule],
  exports: [declarations, NgApexchartsModule]
})
export class AppChartModule {}
