import { Component, Input, EventEmitter } from '@angular/core';
import { Output } from '@angular/core';

@Component({
  selector: 'hpms-tree-list',
  templateUrl: './tree-list.component.html',
  styleUrls: ['./tree-list.component.scss']
})
export class TreeListComponent {
  @Output()
  selectedItemChange = new EventEmitter();
  @Input()
  set dataSource(value: any[]) {
    this.treeData = value;
  }
  @Input()
  set defaultSelectedMenus(value: any[]) {
    this._defaultSelection = value;
    this.setDefaultItem();
  }
  @Input() sourceMatchKey: string = '';
  @Input() defaultMatchKey: string = '';
  @Input() displayKey: string = '';
  @Input() selectionKey: string = '';
  treeData: any[] = [];
  private _defaultSelection: any[] = [];
  private selectedItems = [];
  getChildren = menus => menus?.node;
  selectedNodeChange($event) {
    this.EmitSelectedItems();
  }
  private setDefaultItem() {
    this.treeData.forEach(treeItem => {
      this.setSelectedDefaultMenuItems(treeItem);
    });
  }
  private setSelectedDefaultMenuItems(treeItem: any) {
    const hasItem = this._defaultSelection.find(x => x[this.defaultMatchKey] === treeItem[this.sourceMatchKey]);
    treeItem[this.selectionKey] = hasItem ? 1 : 0;
    const children = treeItem.node;
    if (!children) {
      return;
    }
    for (let index = 0; index < children.length; index++) {
      const hasItem = this._defaultSelection.find(x => x[this.defaultMatchKey] === children[index][this.sourceMatchKey]);
      children[index][this.selectionKey] = hasItem ? 1 : 0;
      this.setSelectedDefaultMenuItems(children[index]);
    }
  }
  private EmitSelectedItems() {
    this.selectedItems = [];
    this.treeData.forEach(treeItem => {
      this.iterateSelectedItems(treeItem);
    });
    this.selectedItemChange.emit(this.selectedItems);
  }
  private iterateSelectedItems(treeItem: any) {
    if (treeItem[this.selectionKey] === 1) {
      const hasItemExists = this.selectedItems.find(x => x[this.sourceMatchKey] === treeItem[this.sourceMatchKey]);
      if (!hasItemExists) {
        this.selectedItems.push(treeItem);
      }
    }
    const children = treeItem.node;
    if (!children) {
      return;
    }
    for (let index = 0; index < children.length; index++) {
      if (children[index][this.selectionKey] === 1) {
        const hasItemExists = this.selectedItems.find(x => x[this.sourceMatchKey] === children[index][this.sourceMatchKey]);
        if (!hasItemExists) {
          this.selectedItems.push(children[index]);
        }
      }
      this.iterateSelectedItems(children[index]);
    }
  }
}
