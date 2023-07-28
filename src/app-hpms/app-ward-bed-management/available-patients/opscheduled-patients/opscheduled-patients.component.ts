import { Component, OnInit } from '@angular/core';
import { OperationTheaterPatientMap } from 'app-hpms/app-ward-bed-management/model/operation-theater-patient-map.model';
import { BaseFields } from 'app-hpms/commons/base-fields.model';
import { PatientSurgeryScheduleService } from './services/patient-surgery-schedule.service';

@Component({
  selector: 'hpms-opscheduled-patients',
  templateUrl: './opscheduled-patients.component.html',
  styleUrls: ['./opscheduled-patients.component.scss'],
  providers: [PatientSurgeryScheduleService]
})
export class OpscheduledPatientsComponent extends BaseFields implements OnInit {
  allGridData: OperationTheaterPatientMap[] = [];
  constructor(private patientSurgeryScheduleService: PatientSurgeryScheduleService) {
    super();
  }

  ngOnInit(): void {
    this.defineGridConfig();
    this.loadDefault();
  }
  onGridRowSelect($event) {}
  private defineGridConfig() {
    this.patientSurgeryScheduleService.getGridColumns().subscribe(column => {
      this.columnDefinition = column;
    });
  }
  private loadDefault() {
    this.allGridData = [];
    this.patientSurgeryScheduleService.getAll().subscribe(req => {
      this.allGridData = req;
    });
  }
}
