import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'hpms-utility-dashboard',
  templateUrl: './utility-dashboard.component.html',
  styleUrls: ['./utility-dashboard.component.scss']
})
export class UtilityDashboardComponent implements OnInit {
  selectedTab: string = 'Overview';
  selectedSubNav: string = 'Dashboard';
  hospitalName: string = '';
  constructor() {}

  ngOnInit(): void {}
  onTabClick(id: string) {
    this.selectedTab = id;
  }
  onMenuClick(id: string) {
    this.selectedSubNav = id;
  }
  isActive(tabId: string) {
    return tabId === this.selectedTab ? 'active' : '';
  }
  isActiveNav(tabId: string) {
    return tabId === this.selectedTab ? 'active' : '';
  }
  get isDashboard(): boolean {
    return this.selectedSubNav === 'Dashboard';
  }
}
