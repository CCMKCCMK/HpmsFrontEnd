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
  @Input() defaultSelectedItem: any;
  @Input() allowMultiSelect: boolean;
  @Input() optionKeys: AppSelectOptionKeys;

  @Output() OnSelectedItemChange = new EventEmitter();
  selectedItem: any;
  constructor() {}

  ngOnInit() {
    if (this.allowMultiSelect) {
      this.selectedItem = [];
      if (this.defaultSelectedItem) {
        this.selectedItem.push(this.defaultSelectedItem);
      }
      return;
    }
    this.selectedItem = this.defaultSelectedItem;
  }
  onChange($event: any[]) {
    if ($event) {
      this.OnSelectedItemChange.emit($event);
    }
  }
}
