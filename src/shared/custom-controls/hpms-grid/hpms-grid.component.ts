import { Component, Input, OnInit, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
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
export class HpmsGridComponent implements OnInit, OnChanges {
  // --- Existing Properties ---
  @Input() enableCheckbox: boolean;
  @Input() enableSearch: boolean;
  @Input() allowMultiSelect: boolean;
  @Input() columns: GridColumns[];
  @Input() set dataSource(data: any[]) {
    this._dataSource = data;
    this._tempDataSource = data ? JSON.parse(JSON.stringify(data)) : [];
  }
  @Input() contextMenuItems: GridContextMenu[];
  @Input() enableEditContextMenu = true;
  @Input() showOnlyDeleteMenu = false;
  private _dataSource: any[] = [];
  get dataSource(): any[] {
    return this._dataSource;
  }

  @Output() gridRowSelect = new EventEmitter<any>();

  selectedRowIndex = -1;
  columnNames: any[] = [];
  defaultContextMenus: any[] = [];
  _tempDataSource: any[] = [];

  // --- New Properties for Responsiveness ---
  isMobileOrTablet$: Observable<boolean>;

  constructor(public screenPermissionValidatorService: ScreenPermissionValidatorService, private breakpointObserver: BreakpointObserver) {
    this.isMobileOrTablet$ = this.breakpointObserver.observe([Breakpoints.Handset, Breakpoints.Tablet]).pipe(
      map(result => result.matches),
      shareReplay()
    );
  }

  ngOnInit(): void {
    this.defineDefaultMenus();
    this.appendCustomContextMenu();
  }

  ngOnChanges(changes: SimpleChanges): void {
    // This handles the case where dataSource is updated after initialization
    if (changes.dataSource && !changes.dataSource.firstChange) {
      this._tempDataSource = this.dataSource ? JSON.parse(JSON.stringify(this.dataSource)) : [];
    }
  }

  // --- Existing Methods (no changes needed) ---
  rowActionClick(action: string, data: any) {
    const actionLowerCase = action.toLowerCase();
    this.actionSelect(actionLowerCase !== GridAction.edit && actionLowerCase !== GridAction.delete ? action : actionLowerCase, data);
  }

  rowClick(data: any) {
    this.gridRowSelect.emit(data);
  }

  actionSelect(action: string, data: any) {
    this.gridRowSelect.emit({ action, data });
  }

  getColumnValue(item: any, field: string): string {
    return item[field] || '';
  }

  get hasContextMenus(): boolean {
    return this.enableEditContextMenu || this.defaultContextMenus?.length > 0;
  }

  get hasGridData(): boolean {
    return this.dataSource?.length > 0;
  }

  defineDefaultMenus() {
    this.defaultContextMenus = [];
    if (!this.showOnlyDeleteMenu) {
      this.validateEditPermission();
    }
    this.validateDeletePermission();
  }

  validateEditPermission() {
    if (this.screenPermissionValidatorService.hasEditAccess) {
      this.defaultContextMenus.push({ text: 'Edit', title: 'Edit', icon: 'pencil', id: 'Edit', menuCss: 'btn-primary-outline' });
    }
  }

  validateDeletePermission() {
    if (this.screenPermissionValidatorService.hasDeleteAccess) {
      this.defaultContextMenus.push({ text: 'Delete', title: 'Delete', icon: 'trash', id: 'Delete', menuCss: 'btn-danger-outline' });
    }
  }

  appendCustomContextMenu() {
    if (this.showOnlyDeleteMenu && this.contextMenuItems?.length > 0) {
      this.contextMenuItems.forEach(item => {
        this.defaultContextMenus.push(item);
      });
    } else if (this.enableEditContextMenu) {
      if (this.contextMenuItems && this.contextMenuItems.length > 0) {
        this.contextMenuItems.forEach(item => {
          this.defaultContextMenus.push(item);
        });
      }
    } else {
      this.defaultContextMenus = this.contextMenuItems;
    }
  }

  filterGrid(event: any) {
    const filterValue = event?.target?.value?.toLowerCase();
    if (!filterValue) {
      this.dataSource = this._tempDataSource;
      return;
    }

    const filteredData = this._tempDataSource.filter(item => {
      return this.columns.some(column => {
        const value = item[column.name];
        return value && value.toString().toLowerCase().includes(filterValue);
      });
    });

    this.dataSource = filteredData;
  }
}
