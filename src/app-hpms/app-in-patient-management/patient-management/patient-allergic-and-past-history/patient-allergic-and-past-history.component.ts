import { Component, Input, OnInit } from '@angular/core';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { DateFieldHelperService } from '@shared/services/date-field-helper.service';
import { OnGoingCriticalTreatments } from 'app-hpms/app-in-patient-management/model/on-going-critical-treatments.model';
import { PatientOnGoingTreatments } from 'app-hpms/app-in-patient-management/model/patient-on-going-treatments.model';
import { OnGoingCriticalTreatmentsService } from 'app-hpms/app-in-patient-management/Services/on-going-critical-treatments.service';
import { PatientOGoinGTreatmentTransactionService } from 'app-hpms/app-in-patient-management/Services/patient-on-going-treatment.transaction.service';
import { PatientOnGoingTreatmentsService } from 'app-hpms/app-in-patient-management/Services/patient-on-going-treatments.service';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { from } from 'rxjs';
import { concatMap, filter, tap } from 'rxjs/operators';

@Component({
  selector: 'hpms-patient-allergic-and-past-history',
  templateUrl: './patient-allergic-and-past-history.component.html',
  styleUrls: ['./patient-allergic-and-past-history.component.scss']
})
export class PatientAllergicAndPastHistoryComponent implements OnInit {
  @Input() set patientId(value: number) {
    this._patientId = value || 0;
    this.init();
  }
  displayModal: boolean;
  allIllness: OnGoingCriticalTreatments[] = [];
  allIllnessByPatient!: PatientOnGoingTreatments[];
  maxDate: any;
  private _patientId: number;
  constructor(
    private onGoingCriticalTreatmentsService: OnGoingCriticalTreatmentsService,
    private patientOnGoingTreatmentsService: PatientOnGoingTreatmentsService,
    private patientOGoinGTreatmentTransactionService: PatientOGoinGTreatmentTransactionService,
    private dateFieldHelperService: DateFieldHelperService,
    private confirmDialogService: ConfirmDialogService
  ) {}
  ngOnInit(): void {
    this.patientOGoinGTreatmentTransactionService.saveCritialIllness
      .pipe(
        filter(x => x > 0),
        concatMap(patientId => this.savePatientIlleness(patientId))
      )
      .subscribe();
  }
  get patientId(): number {
    return this._patientId;
  }
  delete(item: PatientOnGoingTreatments) {
    this.confirmDialogService
      .confirmDialog(GlobalMessageConstants.message.confirmation.deleteHeader, GlobalMessageConstants.message.confirmation.deleteMessage)
      .pipe(
        filter(value => value),
        concatMap(() => this.patientOnGoingTreatmentsService.delete(item?.id))
      )
      .subscribe(() => this.init());
  }
  onModalClose($event) {
    this.displayModal = false;
  }
  rowIndexDateChange($event) {
    if ($event && this.allIllnessByPatient?.length > 0) {
      this.allIllnessByPatient[$event?.rowIndex].treatmentFrom = $event?.value;
    }
  }

  private init(): void {
    this.loadCriticalIllness();
    this.maxDate = this.dateFieldHelperService.getDateRangeValue();
  }
  private loadCriticalIllness() {
    this.onGoingCriticalTreatmentsService
      .getAll()
      ?.pipe(
        tap(allIllness => {
          allIllness?.forEach(x => (x.isActive = false));
          this.allIllness = allIllness;
        }),
        concatMap(() => this.patientOnGoingTreatmentsService.getAllByPatientId(this._patientId))
      )
      .subscribe(patientCritialIllness => {
        this.allIllnessByPatient = patientCritialIllness;
        this.mapPatientIllness();
      });
  }
  private mapPatientIllness() {
    if (this.patientId === 0) {
      this.allIllnessByPatient = [];
      this.allIllness?.forEach(x => {
        this.allIllnessByPatient.push({
          id: 0,
          patientId: this._patientId,
          treatmentId: x?.id,
          treatmentName: x?.name,
          treatmentFrom: '',
          isActive: x?.isActive
        });
      });
    } else {
      let mappedIds: any[] = [];
      this.allIllnessByPatient?.forEach(x => {
        const treatment = this.allIllness?.find(t => t?.id === x?.treatmentId);
        x['treatmentName'] = treatment?.name;
        x['isActive'] = true;
        mappedIds.push(x?.treatmentId);
      });
      this?.allIllness?.forEach(tt => {
        if (!(mappedIds.indexOf(tt?.id) > -1)) {
          this.allIllnessByPatient.push({
            id: 0,
            patientId: this._patientId,
            treatmentId: tt?.id,
            treatmentName: tt?.name,
            treatmentFrom: '',
            isActive: tt?.isActive
          });
        }
      });
    }
  }
  private savePatientIlleness(patientId: number) {
    this.patientId = patientId;
    const saveNewIllness = this.allIllnessByPatient?.filter(x => x?.id === 0 && x.isActive);
    saveNewIllness?.forEach(x => (x.patientId = patientId));
    return from(saveNewIllness).pipe(
      concatMap((postModel: PatientOnGoingTreatments) => this.patientOnGoingTreatmentsService.save(postModel))
    );
  }
}
