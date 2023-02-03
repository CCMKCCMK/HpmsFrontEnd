import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'hpms-dashboard-widget-card',
  templateUrl: './dashboard-widget-card.component.html',
  styleUrls: ['./dashboard-widget-card.component.scss']
})
export class DashboardWidgetCardComponent {
  @Input() title: string;
  @Input() source: any[];
}
