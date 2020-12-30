import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { AppSelectOptionKeys } from '../model/app-select-option-keys';

@Component({
  selector: 'hpms-app-select-search',
  templateUrl: './app-select-search.component.html',
  styleUrls: ['./app-select-search.component.scss']
})
export class AppSelectSearchComponent implements OnInit {
  @Input() placeHolder = 'Select';
  @Input() dataSource: any[] = [];
  @Input() set defaultSelectedItem(value: any) {
    this._defaultSelectedItem = value;
    this.setSelectedItems();
  }
  @Input() allowMultiSelect: boolean;
  @Input() optionKeys: AppSelectOptionKeys;

  @Output() OnSelectedItemChange = new EventEmitter();
  selectedItem: any;
  _defaultSelectedItem: any;
  constructor() {}

  ngOnInit() {}
  private setSelectedItems() {
    if (this.allowMultiSelect) {
      this.selectedItem = [];
      if (this._defaultSelectedItem) {
        this.selectedItem.push(this._defaultSelectedItem);
      }
      return;
    }
    if (this._defaultSelectedItem) {
      this.selectedItem = this._defaultSelectedItem;
    }
  }
  onChange($event: any[]) {
    if ($event) {
      this.OnSelectedItemChange.emit($event);
    }
  }
}
