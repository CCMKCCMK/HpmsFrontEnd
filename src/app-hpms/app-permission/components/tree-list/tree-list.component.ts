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
  getChildren = menus => menus?.node;
  selectedNodeChange(data, $event) {}
  private setDefaultItem() {
    this.treeData.forEach(menuItem => {
      this.setSelectedMenuItems(menuItem);
    });
  }
  private setSelectedMenuItems(menuitem: any) {
    const children = menuitem.node;
    if (!children) {
      return;
    }
    for (let index = 0; index < children.length; index++) {
      const hasItem = this._defaultSelection.find(x => x[this.defaultMatchKey] === children[index][this.sourceMatchKey]);
      if (hasItem) {
        children[index].isSelected = true;
      }
      this.setSelectedMenuItems(children[index]);
    }
  }
}
