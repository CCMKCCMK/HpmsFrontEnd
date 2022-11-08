import { AfterViewInit, Component, ViewChild } from '@angular/core';
import { HelperService } from '@shared/services/helper.service';
import { jqxDockingComponent } from 'jqwidgets-ng/jqxdocking';
@Component({
  selector: 'hpms-admin-dash-board',
  templateUrl: './admin-dash-board.component.html',
  styleUrls: ['./admin-dash-board.component.scss']
})
export class AdminDashBoardComponent implements AfterViewInit {
  @ViewChild('hpmsDocking', { static: false }) hpmsDocking: jqxDockingComponent;
  source: string[] = [
    'JavaScript Certification - Welcome to our network',
    'Business Challenges via Web take a part',
    'jQWidgets better web, less time. Take a tour',
    'Facebook - you have 7 new notifications',
    'Twitter - John Doe is following you. Look at his profile',
    'New videos, take a look at YouTube.com'
  ];

  constructor(private helperService: HelperService) {}

  ngAfterViewInit(): void {
    this.hpmsDocking.setWindowPosition('window0', 100, 100);
    this.hpmsDocking.pinWindow('window1');
    this.hpmsDocking.hideAllCloseButtons();
    this.hpmsDocking.showAllCollapseButtons();
  }
  get getWidth(): any {
    return this.helperService.getWidth;
  }
}
