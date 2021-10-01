import { Component, OnInit } from '@angular/core';
import { PeriodicReport } from 'app-hpms/app-hpms-report-viewer/model/periodic-report.model';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { of } from 'rxjs';
import { tap } from 'rxjs/operators';
import { LaboratoryReportService } from '../../services/laboratory-report.service';

@Component({
  selector: 'hpms-laboratort-periodic-report',
  templateUrl: './laboratort-periodic-report.component.html',
  styleUrls: ['./laboratort-periodic-report.component.scss'],
  providers: [LaboratoryReportService]
})
export class LaboratortPeriodicReportComponent extends BaseFields implements OnInit {
  startDate: string;
  endDate: string;
  gridData: PeriodicReport[];
  constructor(private laboratoryReportService: LaboratoryReportService) {
    super();
  }

  ngOnInit(): void {
    this.loadColumnConfig().subscribe(columns => {
      this.columnDefinition = columns;
    });
  }
  searchClick() {
    this.gridData = [];
    this.loadGrid().subscribe();
  }
  startDateChange($event) {
    this.startDate = $event;
  }
  endDateChange($event) {
    this.endDate = $event;
  }
  private loadGrid() {
    if (!this.startDate) {
      return of([]);
    }
    return this.laboratoryReportService.getPeriodicReport(this.startDate, this.endDate).pipe(
      tap(response => {
        this.gridData = response;
      })
    );
  }
  private loadColumnConfig() {
    return this.laboratoryReportService.getGridSettings();
  }
}
