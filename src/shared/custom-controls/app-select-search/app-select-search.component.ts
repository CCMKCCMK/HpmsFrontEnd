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
      this.loadVirtualDataSource();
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
  bufferSize = 50;
  numberOfItemsFromEndBeforeFetchingMore = 10;
  _dataSourceBuffer: any[] = [];
  loading = false;
  private _dataSource: any[] = [];
  private _optionKeys: AppSelectOptionKeys;
  get dataSourceBuffer(): any[] {
    return this._dataSourceBuffer;
  }
  get optionKeys(): AppSelectOptionKeys {
    return this._optionKeys;
  }
  onChange($event: any[]) {
    if ($event) {
      this.OnSelectedItemChange.emit($event);
    }
  }
  onScrollToEnd() {
    this.fetchMore();
  }
  onScroll({ end }) {
    if (this.loading || this._dataSource.length <= this._dataSourceBuffer.length) {
      return;
    }

    if (end + this.numberOfItemsFromEndBeforeFetchingMore >= this._dataSourceBuffer.length) {
      this.fetchMore();
    }
  }
  private loadVirtualDataSource() {
    if (this._dataSource?.length > this.bufferSize) {
      this._dataSourceBuffer = this._dataSource?.slice(0, this.bufferSize);
      return;
    }
    this._dataSourceBuffer = this._dataSource;
  }
  private fetchMore() {
    const len = this._dataSourceBuffer?.length;
    const more = this._dataSource?.slice(len, this.bufferSize + len);
    this.loading = true;
    // using timeout here to simulate backend API delay
    setTimeout(() => {
      this.loading = false;
      this._dataSourceBuffer = this._dataSourceBuffer?.concat(more);
    }, 200);
    this.sortSelectList();
  }
  onSearch(searchData: any) {
    const term = searchData?.term?.toLowerCase()?.replace(/\s/g, '');
    if (!term) {
      this.fetchMore();
      return;
    }
    let searchSource = [];
    this._dataSource?.forEach(x => {
      if (
        x[this.optionKeys?.textField]?.toLowerCase()?.replace(/\s/g, '').indexOf(term) > -1 ||
        x[this.optionKeys?.textField]?.toLowerCase() === term
      ) {
        searchSource.push(x);
      }
    });
    if (!searchSource || searchSource?.length === 0) {
      return [];
    }
    this.loading = searchSource?.length > 0;
    if (searchSource?.length > this.bufferSize) {
      const len = this._dataSourceBuffer?.length;
      searchSource = searchSource?.slice(len, this.bufferSize + len);
    }
    // using timeout here to simulate backend API delay
    setTimeout(() => {
      this.loading = false;
      this._dataSourceBuffer = this._dataSourceBuffer?.concat(searchSource);
    }, 200);
    this.sortSelectList();
  }
  private setSelectedItems() {
    if (this._defaultSelectedItem) {
      this.selectedItem = this._defaultSelectedItem;
    }
  }
  private sortSelectList() {
    if (this._dataSourceBuffer?.length > 0 && this._optionKeys) {
      this._dataSourceBuffer.sort((a, b) => (a[this.optionKeys?.textField] > b[this.optionKeys?.textField] ? 1 : -1));
    }
  }
}
