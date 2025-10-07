import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { GridColumns } from '../model/GridColumns';
import { GridContextMenu } from '../model/grid-contex-menu.model';
import { GridAction } from 'app-hpms/constants/App.Enums';
import { ScreenPermissionValidatorService } from 'app-hpms/commons/services/screen-permission-validator.service';
import { map, shareReplay } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';

@Component({
  selector: 'hpms-grid',
  templateUrl: './hpms-grid.component.html',
  styleUrls: ['./hpms-grid.component.scss']
})
export class HpmsGridComponent implements OnInit {
  @Input() enableCheckbox: boolean;
  @Input() enableSearch: boolean;
  @Input() allowMultiSelect: boolean;
  @Input() columns: GridColumns[];
  @Input() set dataSource(value: any[]) {
    this._dataSource = value;
  }
  @Input() contextMenuItems: GridContextMenu[];
  @Input() enableEditContextMenu = true;
  @Input() showOnlyDeleteMenu = false;
  @Output() gridRowSelect = new EventEmitter();
  selectedRowIndex = -1;
  myFilterValue: any;
  columnNames: string[] = [];
  defaultContextMenus: GridContextMenu[] = [];
  isDarkMode = true;
  isMobileOrTablet$: Observable<boolean>;
  private _tempDataSource = [];
  private _dataSource: any[];

  constructor(public screenPermissionValidatorService: ScreenPermissionValidatorService, private breakpointObserver: BreakpointObserver) {
    this.isMobileOrTablet$ = this.breakpointObserver.observe([Breakpoints.Handset, Breakpoints.Tablet]).pipe(
      map(result => result.matches),
      shareReplay()
    );
  }
  ngOnInit(): void {
    this._tempDataSource = JSON.parse(JSON.stringify(this.dataSource));
    this.defineDefaultMenus();
    this.appendCustomContextMenu();
  }
  rowActionClick(action: string, item: any): void {
    const contextAction = action.toLowerCase();
    if (contextAction === GridAction.edit || contextAction === GridAction.delete) {
      this.actionSelect(contextAction, item);
      return;
    }
    this.actionSelect(action, item);
  }

  rowClick($event: any): void {
    this.gridRowSelect.emit($event);
  }
  toggleDarkMode() {
    this.isDarkMode = !this.isDarkMode;
  }
  actionSelect(actionType: string, data: any): void {
    const actionData = {
      action: actionType,
      data
    };
    this.gridRowSelect.emit(actionData);
  }
  getColumnValue(data: any, columnField: string): any {
    const displayValue = data[columnField] || '';
    return displayValue;
  }
  get dataSource(): any[] {
    return this._dataSource;
  }
  get hasContextMenus(): boolean {
    return this.enableEditContextMenu || this.defaultContextMenus?.length > 0;
  }
  get hasGridData(): boolean {
    return this.dataSource?.length > 0;
  }
  private defineDefaultMenus() {
    this.defaultContextMenus = [];
    if (this.showOnlyDeleteMenu) {
      this.validateDeletePermission();
      return;
    }
    this.validateEditPermission();
    this.validateDeletePermission();
  }
  private validateEditPermission() {
    if (this.screenPermissionValidatorService.hasEditAccess) {
      this.defaultContextMenus.push({ text: 'Edit', title: 'Edit', icon: 'pencil', id: 'Edit', menuCss: 'btn-primary-outline' });
    }
  }
  private validateDeletePermission() {
    if (this.screenPermissionValidatorService.hasDeleteAccess) {
      this.defaultContextMenus.push({ text: 'Delete', title: 'Delete', icon: 'trash', id: 'Delete', menuCss: 'btn-danger-outline' });
    }
  }
  private appendCustomContextMenu(): void {
    if (this.showOnlyDeleteMenu && this.contextMenuItems?.length > 0) {
      this.contextMenuItems.forEach(data => {
        this.defaultContextMenus.push(data);
      });
      return;
    }
    if (!this.enableEditContextMenu) {
      this.defaultContextMenus = this.contextMenuItems;
      return;
    }
    if (this.contextMenuItems && this.contextMenuItems.length > 0) {
      this.contextMenuItems.forEach(data => {
        this.defaultContextMenus.push(data);
      });
    }
  }
  filterGrid($event) {
    let searchKey = $event?.target?.value;
    if (!searchKey) {
      this.dataSource = this._tempDataSource;
      return;
    }
    let filteredResult = [];
    this.columns?.forEach(column => {
      const filteredData = this._tempDataSource.filter(
        x => x[column.name] && x[column.name]?.toString().toLowerCase().indexOf(searchKey) > -1
      );
      if (filteredData.length > 0) {
        filteredResult = filteredResult.concat(filteredData);
      }
    });
    this.dataSource = filteredResult;
  }
}
