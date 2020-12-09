import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { GridColumns } from '../model/GridColumns';
import { GridContextMenu } from '../model/grid-contex-menu.model';
import { DatePipe } from '@angular/common';
import { GridAction } from 'app-hpms/constants/App.Enums';

@Component({
  selector: 'hpms-grid',
  templateUrl: './hpms-grid.component.html',
  styleUrls: ['./hpms-grid.component.scss'],
  providers: [DatePipe]
})
export class HpmsGridComponent implements OnInit {
  @Input() enableCheckbox: boolean;
  @Input() enableSearch: boolean;
  @Input() allowMultiSelect: boolean;
  @Input() columns: GridColumns[];
  @Input() dataSource: any[];
  @Input() contextMenuItems: GridContextMenu[];
  @Input() enableEditContextMenu = true;
  @Output() gridRowSelect = new EventEmitter();
  selectedRowIndex = -1;
  myFilterValue: any;

  columnNames: string[] = [];
  defaultContextMenus: GridContextMenu[] = [
    { text: 'Edit', title: 'Edit', icon: 'pencil', id: 'Edit' },
    { text: 'Delete', title: 'Delete', icon: 'trash', id: 'Delete' }
  ];
  rowClick($event: any): void {
    this.gridRowSelect.emit($event);
  }
  actionSelect(actionType: string, data: any): void {
    const actionData = {
      action: actionType,
      data
    };
    this.gridRowSelect.emit(actionData);
  }
  ngOnInit(): void {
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
  private appendCustomContextMenu(): void {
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
}
