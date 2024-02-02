import { GridColumns } from '@shared/custom-controls/model/GridColumns';

export interface WidgetTable {
  columnDefinition: GridColumns[];
  data: any[];
}
