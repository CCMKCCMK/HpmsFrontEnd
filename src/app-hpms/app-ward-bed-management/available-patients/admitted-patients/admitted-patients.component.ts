import { Component, OnInit } from '@angular/core';
import { PatientBedMap } from 'app-hpms/app-ward-bed-management/model/patient-bed-map.model';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { AvailablePatientService } from './services/available-patients.service';

@Component({
  selector: 'hpms-admitted-patients',
  templateUrl: './admitted-patients.component.html',
  styleUrls: ['./admitted-patients.component.scss'],
  providers: [AvailablePatientService]
})
export class AdmittedPatientsComponent extends BaseFields implements OnInit {
  allGridData: PatientBedMap[] = [];
  constructor(private availablePatientService: AvailablePatientService) {
    super();
  }

  ngOnInit(): void {
    this.defineGridConfig();
    this.loadDefault();
  }
  onGridRowSelect($event) {}
  private defineGridConfig() {
    this.availablePatientService.getGridColumns().subscribe(column => {
      this.columnDefinition = column;
    });
  }
  private loadDefault() {
    this.allGridData = [];
    this.availablePatientService.getAll().subscribe(req => {
      this.allGridData = req;
    });
  }
}
