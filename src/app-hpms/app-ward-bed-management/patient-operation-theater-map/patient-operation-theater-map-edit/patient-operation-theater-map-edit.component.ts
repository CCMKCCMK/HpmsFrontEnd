import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { DateFieldHelperService } from '@shared/services/date-field-helper.service';
import { DateFieldConfig } from '@shared/services/model/date-field-config.model';
import { OperationTheaterPatientMap } from 'app-hpms/app-ward-bed-management/model/operation-theater-patient-map.model';
import { OperationTheater } from 'app-hpms/app-ward-bed-management/model/operation-theater.model';
import { OperationTheaterService } from 'app-hpms/app-ward-bed-management/operation-theater/services/operation-theater.service';
import { PatientOperationTheaterMapService } from '../services/patient-operation-theater-map.service';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { Extension } from '@shared/extensions/extension';

@Component({
  selector: 'hpms-patient-operation-theater-map-edit',
  templateUrl: './patient-operation-theater-map-edit.component.html',
  styleUrls: ['./patient-operation-theater-map-edit.component.scss'],
  providers: [OperationTheaterService, PatientOperationTheaterMapService]
})
export class PatientOperationTheaterMapEditComponent implements OnInit {
  @Input() patientId: number;
  @Input() bookingId: number;
  @Input() set dataSource(value: OperationTheaterPatientMap) {
    this._data = value;
    this.ngOnInit();
  }
  @Output() closeEdit = new EventEmitter<boolean>();
  operationTheaters: OperationTheater[] = [];
  selectedOperationTheater: number;
  _data: OperationTheaterPatientMap;
  selectedSurgeryStartTime: any;
  selectedSurgeryEndTime: any;
  formGroup: UntypedFormGroup;
  surgeryStartTime: DateFieldConfig;
  surgeryEndTime: DateFieldConfig;
  surgeryFinished: boolean;
  shiftedToWard: boolean;
  private _edit = false;
  constructor(
    private operationTheaterService: OperationTheaterService,
    private patientOperationTheaterMapService: PatientOperationTheaterMapService,
    private dateFieldHelperService: DateFieldHelperService,
    private formBuilderService: HpmsFormBuilderService
  ) {}

  ngOnInit(): void {
    this.surgeryStartTime = this.dateFieldHelperService.dateControlConfig;
    this.surgeryStartTime.fieldMinDate = this.dateFieldHelperService.getDateRangeValue(0);
    this.surgeryStartTime.fieldMaxDate = this.dateFieldHelperService.getDateRangeValue(30);
    this.surgeryEndTime = this.dateFieldHelperService.dateControlConfig;
    this.surgeryEndTime.fieldMinDate = this.dateFieldHelperService.getDateRangeValue(0);
    this.surgeryEndTime.fieldMaxDate = this.dateFieldHelperService.getDateRangeValue(30);
    this.createForm();
    this.loadDefaults();
  }
  operationTheaterChange($event) {
    const selectedIndex = $event.options.selectedIndex;
    if (selectedIndex > -1) {
      this.selectedOperationTheater = this.operationTheaters[selectedIndex - 1]?.optid;
    }
  }

  surgeryStartDateChange($event) {
    this.selectedSurgeryStartTime = $event;
    if (this.formGroup?.controls) {
      this.formGroup.controls['surgerytime'].setValue($event);
    }
  }
  surgeryEndDateChange($event) {
    this.selectedSurgeryEndTime = $event;
    if (this.formGroup?.controls) {
      this.formGroup.controls['surgeryEndtime'].setValue($event);
    }
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  onSubmit(data: OperationTheaterPatientMap) {
    const payloadData: OperationTheaterPatientMap = {
      optid: this.selectedOperationTheater,
      optmapid: this.dataSource?.optmapid || 0,
      bookingid: this.bookingId,
      patientid: this.patientId,
      shiftedToWard: this.shiftedToWard,
      surgeryFinished: this.surgeryFinished,
      surgeryProcedure: data?.surgeryProcedure,
      surgerytime: this.selectedSurgeryStartTime,
      surgeryEndtime: this.selectedSurgeryEndTime
    };
    this.patientOperationTheaterMapService.save(payloadData).subscribe(() => this.closeEdit.emit(false));
  }
  get dataSource(): OperationTheaterPatientMap {
    return this._data;
  }

  get isEditForm(): boolean {
    return this._edit;
  }
  private createForm() {
    this.formGroup = this.formBuilderService.getPatientOperationTheaterMapForm();
  }

  private editForm() {
    this._edit = true;
    this.selectedSurgeryStartTime = this.dataSource?.surgerytime;
    this.selectedSurgeryEndTime = this.dataSource?.surgeryEndtime;
    this.selectedOperationTheater = this.dataSource.optid;
    this.shiftedToWard = this.dataSource?.shiftedToWard;
    this.surgeryFinished = this.dataSource?.surgeryFinished;
    this.formGroup.controls['surgerytime'].setValue(this.selectedSurgeryStartTime);
    this.formGroup.controls['surgeryEndtime'].setValue(this.selectedSurgeryEndTime);
    this.formGroup.controls['shiftedToWard'].setValue(this.shiftedToWard);
    this.formGroup.controls['surgeryFinished'].setValue(this.surgeryFinished);
    this.formGroup.controls['surgeryProcedure'].setValue(this.dataSource?.surgeryProcedure);
  }

  private loadDefaults() {
    this.operationTheaterService.getAll().subscribe(data => {
      this.operationTheaters = Extension.isValidObject(data) ? data : [];
      if (this.dataSource?.optmapid > 0) {
        this.editForm();
      }
    });
  }
}
