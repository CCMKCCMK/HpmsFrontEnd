import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { DateFieldHelperService } from '@shared/services/date-field-helper.service';
import { DateFieldConfig } from '@shared/services/model/date-field-config.model';
import { HospitalBedService } from 'app-hpms/app-ward-bed-management/bed/services/hospital-bed.service';
import { HospitalBlockService } from 'app-hpms/app-ward-bed-management/hospital-block/services/hospital-block.service';
import { HospitalFloorService } from 'app-hpms/app-ward-bed-management/hospital-floor/services/hospital-floor.service';
import { Bed } from 'app-hpms/app-ward-bed-management/model/bed.model';
import { HospitalBlock } from 'app-hpms/app-ward-bed-management/model/hospital-block.model';
import { HospitalFloor } from 'app-hpms/app-ward-bed-management/model/hospital-floor.model';
import { PatientBedMap } from 'app-hpms/app-ward-bed-management/model/patient-bed-map.model';
import { Ward } from 'app-hpms/app-ward-bed-management/model/ward.model';
import { HospitalWardService } from 'app-hpms/app-ward-bed-management/ward/services/hospital-ward.service';
import { concatMap } from 'rxjs/operators';
import { tap } from 'rxjs/operators';
import { PatientBedMapService } from '../services/patient-bed-map.service';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { forkJoin } from 'rxjs';
import { Extension } from '@shared/extensions/extension';

@Component({
  selector: 'hpms-edit-patient-bed-map',
  templateUrl: './edit-patient-bed-map.component.html',
  styleUrls: ['./edit-patient-bed-map.component.scss'],
  providers: [PatientBedMapService, HospitalBlockService, HospitalFloorService, HospitalWardService, HospitalBedService]
})
export class EditPatientBedMapComponent implements OnInit {
  @Input() patientId: number;
  @Input() bookingId: number;
  @Input() selectedAdmissionDate: any = '';
  @Input() selectedDischargeDate: any = '';
  @Input() set dataSource(value: PatientBedMap) {
    this._data = value;
    this.ngOnInit();
  }
  @Output() closeEdit = new EventEmitter<boolean>();
  hospitalBlocks: HospitalBlock[] = [];
  hospitalFloors: HospitalFloor[] = [];
  wards: Ward[] = [];
  selectedBlock: number;
  selectedFloor: number;
  selectedWard: number;
  selecteBed: number;
  isVaccated: boolean;
  useCustomCharge: boolean;
  formGroup: UntypedFormGroup;
  admissionDateFieldConfig: DateFieldConfig;
  dischDateFieldConfig: DateFieldConfig;
  private _maxBeds: number;
  private _wardType: number;
  private _chargePerDay: number;
  private _loadBeds: boolean = false;
  private _edit: boolean = false;
  private _data: PatientBedMap;
  constructor(
    private patientBedMapService: PatientBedMapService,
    private hospitalBlockService: HospitalBlockService,
    private hospitalFloorService: HospitalFloorService,
    private hospitalWardService: HospitalWardService,
    private hospitalBedService: HospitalBedService,
    private dateFieldHelperService: DateFieldHelperService,
    private formBuilderService: HpmsFormBuilderService
  ) {}

  ngOnInit(): void {
    this.admissionDateFieldConfig = this.dateFieldHelperService.dateControlConfig;
    this.admissionDateFieldConfig.fieldMinDate = this.dateFieldHelperService.getDateRangeValue(0);
    this.admissionDateFieldConfig.fieldMaxDate = this.dateFieldHelperService.getDateRangeValue(5);
    this.dischDateFieldConfig = this.dateFieldHelperService.dateControlConfig;
    this.dischDateFieldConfig.fieldMinDate = this.dateFieldHelperService.getDateRangeValue(0);
    this.dischDateFieldConfig.fieldMaxDate = this.dateFieldHelperService.getDateRangeValue(30);
    this.createForm();
    this.loadDefaults();
  }
  admissionDateChange($event) {
    this.selectedAdmissionDate = $event;
    if (this.formGroup?.controls) {
      this.formGroup.controls['occupieddate'].setValue($event);
    }
  }
  dischargeDateChange($event) {
    this.selectedDischargeDate = $event;
    if (this.formGroup?.controls) {
      this.formGroup.controls['vaccateddate'].setValue($event);
    }
  }
  hospitalBlockChange($event) {
    const selectedIndex = $event.options.selectedIndex;
    if (selectedIndex > 0) {
      this.selectedBlock = this.hospitalBlocks[selectedIndex - 1]?.blockid;
      this.loadFloors().subscribe();
    }
  }
  hospitalFloorChange($event) {
    const selectedIndex = $event.options.selectedIndex;
    if (selectedIndex > 0) {
      this.selectedFloor = this.hospitalFloors[selectedIndex - 1]?.floorid;
      this.loadWards().subscribe();
    }
  }
  hospitalWardChange($event) {
    const selectedIndex = $event.options.selectedIndex;
    this._loadBeds = false;
    if (selectedIndex > 0) {
      const selectedWard = this.wards[selectedIndex - 1];
      this.setBedDetails(selectedWard);
    }
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  onBedChange($event: Bed) {
    if ($event) {
      this.selecteBed = $event.bedid;
    }
  }
  get maxBeds(): number {
    return this._maxBeds;
  }
  get wardType(): number {
    return this._wardType;
  }
  get chargePerDay(): number {
    return this._chargePerDay;
  }
  get loadBeds(): boolean {
    return this._loadBeds;
  }
  get isEditForm(): boolean {
    return this._edit;
  }
  get dataSource(): PatientBedMap {
    return this._data;
  }
  onSubmit(data: PatientBedMap) {
    const payloadData: PatientBedMap = {
      pbid: data.pbid,
      bedid: this.selecteBed,
      bookingid: this.bookingId,
      patientid: this.patientId,
      chargeperday: this._chargePerDay,
      isvaccated: data.isvaccated,
      occupieddate: data.occupieddate,
      vaccateddate: data.vaccateddate,
      usecustomecharge: data.usecustomecharge
    };
    this.patientBedMapService
      .save(payloadData)
      .pipe(concatMap(() => this.hospitalBedService.UpdateBedOccupancy(this.selecteBed, this.isOccupied)))
      .subscribe(() => this.closeEdit.emit(false));
  }
  private get isOccupied(): boolean {
    const isOccupied = this.formGroup.controls['occupieddate']?.value;
    return Boolean(isOccupied);
  }
  private createForm() {
    this.formGroup = this.formBuilderService.getPatientBedMapForm();
  }

  private editForm() {
    this.selectedBlock = this.hospitalBlocks?.find(x => x?.blockname === this.dataSource?.blockName)?.blockid;
    this.selectedFloor = this.hospitalFloors?.find(x => x?.floorname === this.dataSource?.floorName)?.floorid;
    const selectedWard = this.wards?.find(x => x?.wardname === this.dataSource?.wardName);
    this.selectedWard = selectedWard?.wardid;
    this.setBedDetails(selectedWard);
    this.selecteBed = this.dataSource?.bedid;
    this.isVaccated = this.dataSource?.isvaccated;
    this.useCustomCharge = this.dataSource?.usecustomecharge;
    this.formGroup.controls['chargeperday'].setValue(this.dataSource?.chargeperday);
    this.formGroup.controls['isvaccated'].setValue(this.isVaccated);
    this.formGroup.controls['usecustomecharge'].setValue(this.useCustomCharge);
    this.selectedAdmissionDate = this.dataSource?.occupieddate;
    this.selectedDischargeDate = this.dataSource?.vaccateddate;
    this.setOccupiedDate();
    this.setDischargeDate();
  }
  private setOccupiedDate() {
    this.formGroup.controls['occupieddate'].setValue(this.selectedAdmissionDate);
  }

  private setDischargeDate() {
    this.formGroup.controls['vaccateddate'].setValue(this.selectedDischargeDate);
  }
  private loadFloors() {
    return this.hospitalFloorService.getAllByBlockId(this.selectedBlock).pipe(tap(data => (this.hospitalFloors = data)));
  }
  private loadWards() {
    return this.hospitalWardService.getAllByFloorId(this.selectedFloor).pipe(tap(data => (this.wards = data)));
  }
  private setBedDetails(selectedWard: Ward) {
    if (selectedWard) {
      this._maxBeds = selectedWard.maxbeds;
      this._chargePerDay = selectedWard.chargeperday;
      this.selectedWard = selectedWard.wardid;
      this._wardType = selectedWard.wardtype;
      setTimeout(() => {
        this._loadBeds = true;
      }, 500);
    }
  }
  private loadDefaults() {
    this._edit = this.dataSource?.pbid > 0;
    if (this._edit) {
      forkJoin([
        this.hospitalBlockService.getAll(),
        this.hospitalFloorService.getAllByBlockName(this.dataSource?.blockName),
        this.hospitalWardService.getAllByFloorName(this.dataSource?.floorName)
      ]).subscribe(x => {
        this.hospitalBlocks = Extension.isValidObject(x[0]) ? x[0] : [];
        this.hospitalFloors = Extension.isValidObject(x[1]) ? x[1] : [];
        this.wards = Extension.isValidObject(x[2]) ? x[2] : [];
        this.editForm();
      });
      return;
    }
    this.setOccupiedDate();
    this.setDischargeDate();
    this.hospitalBlockService.getAll().subscribe(data => {
      this.hospitalBlocks = data;
    });
  }
}
