import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'hpms-dashboard-widget',
  templateUrl: './dashboard-widget.component.html',
  styleUrls: ['./dashboard-widget.component.scss']
})
export class DashboardWidgetComponent implements OnInit {
  @Input() count: number = 0;
  @Input() widgetIcon: string = '';
  @Input() widgetTitle: string = '';
  @Input() widgetFooter: string = '';
  @Input() actionButtonText: string = 'Action';
  @Output() widgetClick = new EventEmitter<any>();
  constructor() {}

  ngOnInit(): void {}
  widgetActionClick() {
    this.widgetClick.emit({});
  }
}
