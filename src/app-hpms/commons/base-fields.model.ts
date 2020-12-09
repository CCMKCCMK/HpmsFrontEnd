import { GridColumns } from '@shared/custom-controls/model/GridColumns';

export class BaseFields {
  public name: string;
  public actionType = '';
  public columnDefinition: GridColumns[] = [];
  public filterValue: any = '';
  public searchList: any[];
  public selectedSearch: any;
  constructor() {
    this.name = '';
    this.actionType = '';
    this.columnDefinition = [];
    this.searchList = [];
  }
}
