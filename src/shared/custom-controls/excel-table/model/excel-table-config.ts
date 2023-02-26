export class ExcelTableConfig {
  columns?: any[];
  dataSource?: any[];
  licenseKey?: string;
  hiddenColumns?: HiddenColumns;
  rowHeaders?: boolean;
  viewportColumnRenderingOffset: number;
  viewportRowRenderingOffset?: string;
  colWidths?: boolean;
  height?: number;
  allowInsertColumn?: boolean;
  allowInsertRow?: boolean;
  allowRemoveColumn?: boolean;
  allowRemoveRow?: boolean;
  autoWrapRow?: boolean;
  autoWrapCol?: boolean;
  stretchH?: string;
  width?: number;
  maxRows?: number;
  manualRowResize?: boolean;
  manualColumnResize?: boolean;
  contextMenu?: boolean;
  filters?: boolean;
  dropdownMenu?: boolean;
  colHeaders: any[];

  constructor() {
    this.viewportColumnRenderingOffset = 27;
    this.viewportRowRenderingOffset = 'auto';
    this.manualRowResize = true;
    this.manualRowResize = true;
    this.maxRows = 25;
    this.contextMenu = true;
    this.filters = true;
    this.dropdownMenu = true;
  }
  afterValidate(isValid, value, row, prop) {
    if (value == false) {
      console.log(value, row, prop);
      alert('Invalid');
      //Value = isValid
      // row = inserted invalid value
      //prop = row index changed
    }
  }
}
export interface HiddenColumns {
  Indicators: boolean;
}
