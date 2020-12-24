import { Component, OnInit } from '@angular/core';
import { PeriodicReport } from 'app-hpms/app-hpms-report-viewer/model/periodic-report.model';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { of } from 'rxjs';
import { tap } from 'rxjs/operators';
import { PharmacyReportService } from '../../services/pharmacy-report.service';

@Component({
  selector: 'hpms-pharmacy-periodic-report',
  templateUrl: './pharmacy-periodic-report.component.html',
  styleUrls: ['./pharmacy-periodic-report.component.scss'],
  providers: [PharmacyReportService]
})
export class PharmacyPeriodicReportComponent extends BaseFields implements OnInit {
  startDate: string;
  endDate: string;
  gridData: PeriodicReport[];
  constructor(private pharmacyReportService: PharmacyReportService) {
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
  private loadGrid() {
    if (!this.startDate) {
      return of([]);
    }
    return this.pharmacyReportService.getPeriodicReport(this.startDate, this.endDate).pipe(
      tap(response => {
        this.gridData = response;
      })
    );
  }
  private loadColumnConfig() {
    return this.pharmacyReportService.getReportGridSettings();
  }
}
