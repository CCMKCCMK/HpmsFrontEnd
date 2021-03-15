import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'hpms-view-case-sheets',
  templateUrl: './view-case-sheets.component.html',
  styleUrls: ['./view-case-sheets.component.scss']
})
export class ViewCaseSheetsComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}
  selectedItems($event) {
    const items = $event;
  }
}
