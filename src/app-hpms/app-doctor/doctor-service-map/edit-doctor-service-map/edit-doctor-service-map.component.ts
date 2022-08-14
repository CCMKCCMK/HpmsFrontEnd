import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { DoctorServiceMapService } from '../services/doctor-service-map.service';
import { DoctorsServicesMap } from 'app-hpms/app-doctor/model/doctors-services-map.model';
import { DoctorsMaster } from 'app-hpms/app-doctor/model/doctors-master.model';
import { DoctorManagementService } from 'app-hpms/app-doctor/doctor-management/services/doctor-management.service';
import { HospitalSupportedService } from 'app-hpms/app-admin/hospital-management/supported-services/services/hospital-supported-service';
import { SupportedService } from 'app-hpms/app-admin/hospital-management/supported-services/model/supported-service.model';
import { forkJoin } from 'rxjs';
import { Extension } from '@shared/extensions/extension';
@Component({
  selector: 'hpms-edit-doctor-service-map',
  templateUrl: './edit-doctor-service-map.component.html',
  styleUrls: ['./edit-doctor-service-map.component.scss'],
  providers: [DoctorServiceMapService, HospitalSupportedService]
})
export class EditDoctorServiceMapComponent implements OnInit {
  formGroup: UntypedFormGroup;
  allDoctors: DoctorsMaster[] = [];
  allSupportedService: SupportedService[] = [];
  data: DoctorsServicesMap = <DoctorsServicesMap>{};
  selectedDoctorValue: any;
  selectedServiceValue: any;
  @Input() set dataSource(value: any) {
    this.data = value;
    this.ngOnInit();
  }
  @Output() closeEdit = new EventEmitter<boolean>();
  constructor(
    private doctorManagementService: DoctorManagementService,
    private hospitalSupportedService: HospitalSupportedService,
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private doctorServiceMapService: DoctorServiceMapService
  ) {}

  ngOnInit() {
    this.createForm();
    this.loadDefaults();
  }
  editDataForm() {
    this.selectedDoctorValue = this.data?.docid;
    this.selectedServiceValue = this.data?.srid;
    this.formGroup.controls['docid'].setValue(this.data?.docid);
    this.formGroup.controls['srid'].setValue(this.data?.srid);
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getDoctorServiceMapForm();
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }

  onSelectedDoctorChange($event: DoctorsMaster) {
    const selectedDoctor = $event;
    if (this.formGroup?.controls) {
      this.formGroup.controls['docid'].patchValue(selectedDoctor?.docid);
    }
  }
  onSelectedServiceChange($event: SupportedService) {
    const selectedService = $event;
    if (this.formGroup?.controls) {
      this.formGroup.controls['srid'].patchValue(selectedService?.srid);
    }
  }
  onSubmit(data: DoctorsServicesMap) {
    data.dsrid = this.data?.dsrid || 0;
    if (!this.formGroup.valid) {
      return;
    }
    this.doctorServiceMapService.save(data).subscribe(() => this.closeEdit.emit(true));
  }
  private loadDefaults() {
    forkJoin([this.doctorManagementService.getAll(), this.hospitalSupportedService.getAll()]).subscribe(responses => {
      this.allDoctors = Extension.isValidObject(responses[0]) ? responses[0] : undefined;
      this.allSupportedService = Extension.isValidObject(responses[1]) ? responses[1] : undefined;
    });
    if (this.data?.dsrid > 0) {
      this.editDataForm();
    }
  }
}
