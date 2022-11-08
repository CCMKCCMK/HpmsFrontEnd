import { Component, OnInit, Input, Output, EventEmitter, ViewChild, AfterViewInit } from '@angular/core';
import { AppSelectOptionKeys } from '../model/app-select-option-keys';
import { jqxComboBoxComponent } from 'jqwidgets-ng/jqxcombobox';
@Component({
  selector: 'hpms-app-select-search',
  templateUrl: './app-select-search.component.html',
  styleUrls: ['./app-select-search.component.scss']
})
export class AppSelectSearchComponent implements OnInit, AfterViewInit {
  @ViewChild('hpmsComboBox', { static: false }) hpmsComboBox: jqxComboBoxComponent;
  @Input() placeHolder = '';
  @Input() dataSource: any[] = [];
  @Input() allowMultiSelect: boolean;
  @Input() optionKeys: AppSelectOptionKeys;
  private count = 0;
  ngAfterViewInit(): void {
    // this.hpmsComboBox.selectItem('United States');
    // this.hpmsComboBox.selectItem('Germany');
  }
  @Input() set defaultSelectedItem(value: any) {
    if (value) {
      this._defaultSelectedItem = value;
      this.setSelectedItems();
    }
  }

  @Output() OnSelectedItemChange = new EventEmitter();
  selectedItemIndex: any;
  _defaultSelectedItem: any;
  constructor() {}

  ngOnInit() {}
  private setSelectedItems() {
    if (this._defaultSelectedItem && this.dataSource?.length > 0) {
      const itemIndex = this.dataSource.findIndex(x => x[this.optionKeys.valueField] === this._defaultSelectedItem);
      this.selectedItemIndex = itemIndex;
    }
  }
  onSelect($event: any) {
    const item = $event?.args?.item?.originalItem;
    if (item) {
      this.OnSelectedItemChange.emit(item);
    }
  }
}
