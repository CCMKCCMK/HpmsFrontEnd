import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { ChartComponent } from 'ng-apexcharts';
import { PieChartOptions } from '../model/chart-options.model';
import { PieChartConfig } from '../model/pie-chart-config.model';

@Component({
  selector: 'hpms-pie-chart',
  templateUrl: './hpms-pie-chart.component.html',
  styleUrls: ['./hpms-pie-chart.component.scss']
})
export class HpmsPieChartComponent {
  @ViewChild('chart') chart: ChartComponent;
  public chartOptions: Partial<PieChartOptions> = <PieChartOptions>{};
  @Input() set config(value: PieChartConfig) {
    if (value) {
      this.initChartConfig(value);
    }
  }
  private initChartConfig(value: PieChartConfig) {
    this.chartOptions = {
      chart: {
        type: 'pie',
        height: '500px',
        width: '500px'
      },
      series: value.series,
      labels: value.labels,
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: {
              width: 200
            },
            legend: {
              position: 'bottom'
            }
          }
        }
      ]
    };
  }
}
