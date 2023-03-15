import { Component, Input, OnInit } from '@angular/core';
import { ThermalPrintData } from '../model/thermal-print-data.model';
import { printDiv } from '../model/html-thermal-print';

@Component({
  selector: 'hpms-thermal-print-layout',
  templateUrl: './thermal-print-layout.component.html',
  styleUrls: ['./thermal-print-layout.component.scss']
})
export class ThermalPrintLayoutComponent implements OnInit {
  @Input() set dataSource(value: ThermalPrintData) {
    this._dataSource = value;
  }
  private _dataSource: ThermalPrintData;
  constructor() {}

  ngOnInit(): void {}
  get dataSource(): ThermalPrintData {
    return this._dataSource;
  }
  printReceipt() {
    printDiv('thermalprint');
  }
}
