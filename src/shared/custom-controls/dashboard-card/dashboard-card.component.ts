import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'hpms-dashboard-card',
  templateUrl: './dashboard-card.component.html',
  styleUrls: ['./dashboard-card.component.scss']
})
export class DashboardCardComponent implements OnInit {
  @Input() iconCss: string;
  @Input() cardLabel: string;
  @Input() cardValue: string;
  constructor() {}

  ngOnInit(): void {}
}
