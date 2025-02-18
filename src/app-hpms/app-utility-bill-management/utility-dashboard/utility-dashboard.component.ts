import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'hpms-utility-dashboard',
  templateUrl: './utility-dashboard.component.html',
  styleUrls: ['./utility-dashboard.component.scss']
})
export class UtilityDashboardComponent implements OnInit {
  selectedTab: string = 'Overview';
  hospitalName: string = '';
  constructor() {}

  ngOnInit(): void {}
  onTabClick(id: string) {
    this.selectedTab = id;
  }
  onMenuClick(id: string) {
    this.selectedTab = id;
  }
  isActive(tabId: string) {
    return tabId === this.selectedTab ? 'active' : '';
  }
}
