import { Component, Input, OnInit, Output, EventEmitter, OnDestroy } from '@angular/core';
import { GridColumns } from '../model/GridColumns';
import { GridContextMenu } from '../model/grid-contex-menu.model';
import { GridAction } from 'app-hpms/constants/App.Enums';
import { ScreenPermissionValidatorService } from 'app-hpms/commons/services/screen-permission-validator.service';
import { map, shareReplay } from 'rxjs/operators';
import { Observable, Subscription } from 'rxjs';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';

export interface SortState {
  column: string;
  direction: 'asc' | 'desc' | null;
}

@Component({
  selector: 'hpms-grid',
  templateUrl: './hpms-grid.component.html',
  styleUrls: ['./hpms-grid.component.scss']
})
export class HpmsGridComponent implements OnInit, OnDestroy {
  @Input() enableCheckbox: boolean;
  @Input() enableSearch: boolean;
  @Input() allowMultiSelect: boolean;
  @Input() columns: GridColumns[];
  @Input() set dataSource(value: any[]) {
    this._rawDataSource = value || [];
    this.processTableState();
  }
  @Input() contextMenuItems: GridContextMenu[];
  @Input() enableEditContextMenu = true;
  @Input() showOnlyDeleteMenu = false;
  @Input() viewMode: 'auto' | 'grid' | 'card' = 'auto';
  @Output() gridRowSelect = new EventEmitter();

  selectedRowIndex = -1;
  myFilterValue: any;
  defaultContextMenus: GridContextMenu[] = [];
  isDarkMode = false;
  isMobileOrTablet$: Observable<boolean>;
  currentViewMode: 'grid' | 'card' = 'grid';

  // TanStack Table Engine State
  sortState: SortState = { column: '', direction: null };
  searchQuery: string = '';
  currentPage: number = 1;
  pageSize: number = 10;
  pageSizeOptions: number[] = [10, 20, 50, 100];

  filteredData: any[] = [];
  pagedData: any[] = [];

  private _rawDataSource: any[] = [];
  private breakpointSub: Subscription;

  constructor(
    public screenPermissionValidatorService: ScreenPermissionValidatorService,
    private breakpointObserver: BreakpointObserver
  ) {
    this.isMobileOrTablet$ = this.breakpointObserver
      .observe([Breakpoints.Handset, Breakpoints.Tablet, '(max-width: 991.98px)'])
      .pipe(
        map(result => result.matches),
        shareReplay()
      );
  }

  ngOnInit(): void {
    this.defineDefaultMenus();
    this.appendCustomContextMenu();

    const isMobileOrTabletDevice = this.breakpointObserver.isMatched([
      Breakpoints.Handset,
      Breakpoints.Tablet,
      '(max-width: 991.98px)'
    ]);

    if (this.viewMode === 'auto') {
      this.currentViewMode = isMobileOrTabletDevice ? 'card' : 'grid';
    } else {
      this.currentViewMode = this.viewMode;
    }

    this.breakpointSub = this.isMobileOrTablet$.subscribe(isMobile => {
      if (this.viewMode === 'auto') {
        this.currentViewMode = isMobile ? 'card' : 'grid';
      }
    });

    this.processTableState();
  }

  ngOnDestroy(): void {
    if (this.breakpointSub) {
      this.breakpointSub.unsubscribe();
    }
  }

  // TanStack Table Engine Core Processing
  processTableState(): void {
    let result = [...this._rawDataSource];

    // 1. Global Filter (Search)
    if (this.searchQuery) {
      const query = this.searchQuery.toLowerCase();
      result = result.filter(item => {
        return (this.columns || []).some(col => {
          const val = item[col.name];
          return val !== null && val !== undefined && val.toString().toLowerCase().includes(query);
        });
      });
    }

    // 2. Sorting Model
    if (this.sortState.column && this.sortState.direction) {
      const col = this.sortState.column;
      const dir = this.sortState.direction === 'asc' ? 1 : -1;
      result.sort((a, b) => {
        const valA = a[col] ?? '';
        const valB = b[col] ?? '';
        if (typeof valA === 'number' && typeof valB === 'number') {
          return (valA - valB) * dir;
        }
        return valA.toString().localeCompare(valB.toString()) * dir;
      });
    }

    this.filteredData = result;

    // Reset pagination if current page exceeds total pages
    const maxPage = Math.max(1, Math.ceil(this.filteredData.length / this.pageSize));
    if (this.currentPage > maxPage) {
      this.currentPage = 1;
    }

    // 3. Pagination Model
    const startIndex = (this.currentPage - 1) * this.pageSize;
    this.pagedData = this.filteredData.slice(startIndex, startIndex + this.pageSize);
  }

  toggleSort(columnName: string): void {
    if (this.sortState.column === columnName) {
      if (this.sortState.direction === 'asc') {
        this.sortState.direction = 'desc';
      } else if (this.sortState.direction === 'desc') {
        this.sortState.column = '';
        this.sortState.direction = null;
      } else {
        this.sortState.direction = 'asc';
      }
    } else {
      this.sortState.column = columnName;
      this.sortState.direction = 'asc';
    }
    this.processTableState();
  }

  getSortIcon(columnName: string): string {
    if (this.sortState.column !== columnName) return '';
    return this.sortState.direction === 'asc' ? '▲' : '▼';
  }

  filterGrid($event: any): void {
    this.searchQuery = $event?.target?.value?.toString().trim() || '';
    this.currentPage = 1;
    this.processTableState();
  }

  toggleViewMode(): void {
    this.currentViewMode = this.currentViewMode === 'grid' ? 'card' : 'grid';
  }

  setViewMode(mode: 'grid' | 'card'): void {
    this.currentViewMode = mode;
  }

  get totalPages(): number {
    if (!this.filteredData || this.filteredData.length === 0) return 1;
    return Math.ceil(this.filteredData.length / this.pageSize);
  }

  get firstItemIndex(): number {
    if (!this.filteredData || this.filteredData.length === 0) return 0;
    return (this.currentPage - 1) * this.pageSize + 1;
  }

  get lastItemIndex(): number {
    if (!this.filteredData || this.filteredData.length === 0) return 0;
    return Math.min(this.currentPage * this.pageSize, this.filteredData.length);
  }

  prevPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.processTableState();
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.processTableState();
    }
  }

  onPageSizeChange(size: any): void {
    this.pageSize = Number(size);
    this.currentPage = 1;
    this.processTableState();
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
    if (!data) return '';
    return data[columnField] ?? '';
  }

  get dataSource(): any[] {
    return this.filteredData;
  }

  get pagedDataSource(): any[] {
    return this.pagedData;
  }

  get hasContextMenus(): boolean {
    return this.enableEditContextMenu || this.defaultContextMenus?.length > 0;
  }

  get hasGridData(): boolean {
    return this.filteredData?.length > 0;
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
      this.defaultContextMenus = this.contextMenuItems || [];
      return;
    }
    if (this.contextMenuItems && this.contextMenuItems.length > 0) {
      this.contextMenuItems.forEach(data => {
        this.defaultContextMenus.push(data);
      });
    }
  }
}


