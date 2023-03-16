import { Component, Input, Output, EventEmitter } from '@angular/core';
import { AppSelectOptionKeys } from '../model/app-select-option-keys';

@Component({
  selector: 'hpms-app-select-search',
  templateUrl: './app-select-search.component.html',
  styleUrls: ['./app-select-search.component.scss']
})
export class AppSelectSearchComponent {
  @Input() placeHolder = '';
  @Input() set dataSource(value: any[]) {
    if (value?.length > 0) {
      this._dataSource = value;
      this.sortSelectList();
    }
  }
  @Input() allowMultiSelect: boolean;
  @Input() set optionKeys(optionKey: AppSelectOptionKeys) {
    this._optionKeys = optionKey;
    this.sortSelectList();
  }
  @Input() set defaultSelectedItem(value: any) {
    if (value) {
      this._defaultSelectedItem = value;
      this.setSelectedItems();
    }
  }

  @Output() OnSelectedItemChange = new EventEmitter();
  selectedItem: any;
  _defaultSelectedItem: any;
  private _dataSource: any[] = [];
  private _optionKeys: AppSelectOptionKeys;
  get dataSource(): any[] {
    return this._dataSource;
  }
  get optionKeys(): AppSelectOptionKeys {
    return this._optionKeys;
  }
  onChange($event: any[]) {
    if ($event) {
      this.OnSelectedItemChange.emit($event);
    }
  }
  private setSelectedItems() {
    if (this._defaultSelectedItem) {
      this.selectedItem = this._defaultSelectedItem;
    }
  }
  private sortSelectList() {
    if (this.dataSource?.length > 0 && this._optionKeys) {
      this._dataSource.sort((a, b) => (a[this.optionKeys?.textField] > b[this.optionKeys?.textField] ? 1 : -1));
    }
  }
}
