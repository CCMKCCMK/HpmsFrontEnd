import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'hpms-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent implements OnInit {
  opened = false;
  @Input() set showAbout(value: boolean) {
    this.opened = value;
  }
  constructor() {}

  ngOnInit(): void {}
  close() {
    this.opened = false;
  }
}
