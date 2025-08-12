import { Component, EventEmitter, Input, OnInit, Output, ViewEncapsulation } from '@angular/core';
import { starsRenderer } from './renderers/stars';
import { progressBarRenderer } from './renderers/progress-bar';
import { alignHeaders, drawCheckboxInRowHeaders, addClassesToRows, changeCheckboxCell } from './utils/hooks-callbacks';
import { ExcelTableConfig } from './model/excel-table-config';
@Component({
  encapsulation: ViewEncapsulation.None,
  selector: 'hpms-excel-table',
  templateUrl: './excel-table.component.html',
  styleUrls: ['./excel-table.component.scss']
})
export class ExcelTableComponent implements OnInit {
  @Input() set config(value: ExcelTableConfig) {
    this._config = value;
    this._loadGrid = true;
    this._displayFinishButton = false;
    if (this.config) {
      this.config.licenseKey = 'non-commercial-and-evaluation';
      this.hiddenColumns['indicators'] = true;
    }
  }
  @Output() editRowsChanged = new EventEmitter<any>();
  alignHeaders = alignHeaders;
  drawCheckboxInRowHeaders = drawCheckboxInRowHeaders;
  addClassesToRows = addClassesToRows;
  changeCheckboxCell = changeCheckboxCell;
  progressBarRenderer = progressBarRenderer;
  starsRenderer = starsRenderer;
  hiddenColumns = {
    indicators: true
  };
  private _loadGrid = false;
  private _displayFinishButton = false;
  private _config!: ExcelTableConfig;
  ngOnInit(): void {}
  detectChanges = (hotInstance, changes: any, source: any) => {
    if (hotInstance?.length > 0) {
      this._displayFinishButton = true;
      const rowData = hotInstance[0];
      const rowIndex = rowData[0];
      const columName = rowData[1];
      const oldValue = rowData[2];
      const newValue = rowData[3];
      for (let idx = 0; idx < this._config.dataSource?.length; idx++) {
        if (rowIndex === idx) {
          this._config.dataSource[rowIndex][columName] = newValue;
        }
      }
    }
  };
  finishEditing() {
    const editedRows = this._config.dataSource;
    this.editRowsChanged.emit(editedRows);
  }
  get config(): ExcelTableConfig {
    return this._config;
  }
  get loadGrid(): boolean {
    return this._loadGrid;
  }
  get displayFinishButton(): boolean {
    return this._displayFinishButton;
  }
}
