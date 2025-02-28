import { Component, Input, OnInit } from '@angular/core';
import { OnGoingCriticalTreatments } from 'app-hpms/app-in-patient-management/model/on-going-critical-treatments.model';
import { PatientOnGoingTreatments } from 'app-hpms/app-in-patient-management/model/patient-on-going-treatments.model';
import { OnGoingCriticalTreatmentsService } from 'app-hpms/app-in-patient-management/Services/on-going-critical-treatments.service';
import { PatientOGoinGTreatmentTransactionService } from 'app-hpms/app-in-patient-management/Services/patient-on-going-treatment.transaction.service';
import { PatientOnGoingTreatmentsService } from 'app-hpms/app-in-patient-management/Services/patient-on-going-treatments.service';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'hpms-patient-allergic-and-past-history',
  templateUrl: './patient-allergic-and-past-history.component.html',
  styleUrls: ['./patient-allergic-and-past-history.component.scss']
})
export class PatientAllergicAndPastHistoryComponent implements OnInit {
  @Input() set patientId(value: number) {
    this._patientId = value;
  }
  displayModal: boolean;
  allIllness: OnGoingCriticalTreatments[] = [];
  allIllnessByPatient!: PatientOnGoingTreatments[];
  private _patientId: number;
  constructor(
    private onGoingCriticalTreatmentsService: OnGoingCriticalTreatmentsService,
    private patientOnGoingTreatmentsService: PatientOnGoingTreatmentsService,
    private patientOGoinGTreatmentTransactionService: PatientOGoinGTreatmentTransactionService
  ) {}

  ngOnInit(): void {
    this.loadCriticalIllness();
    this.patientOGoinGTreatmentTransactionService.saveCritialIllness.pipe(filter(x => x)).subscribe(() => {
      // this.patientOnGoingTreatmentsService.save();
    });
  }
  get patientId(): number {
    return this._patientId;
  }
  delete(item) {}
  onModalClose($event) {
    this.displayModal = false;
  }
  treatmentFrom($event) {}
  private loadCriticalIllness() {
    this.patientOnGoingTreatmentsService.getAllByPatientId(this._patientId).subscribe(x => (this.allIllnessByPatient = x));
    this.onGoingCriticalTreatmentsService.getAll().subscribe(x => (this.allIllness = x));
  }
}
