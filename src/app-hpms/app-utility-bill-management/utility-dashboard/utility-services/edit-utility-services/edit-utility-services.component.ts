import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { FieldHelperService } from '@shared/services/field-helper.service';
import { UtilityServiceMaster } from 'app-hpms/app-utility-bill-management/model/utility-service-master';
import { UtilityServices } from 'app-hpms/app-utility-bill-management/model/utility-services';
import { UtilityServicesService } from 'app-hpms/app-utility-bill-management/services/utility-services.service';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';

@Component({
  selector: 'hpms-edit-utility-services',
  templateUrl: './edit-utility-services.component.html',
  styleUrls: ['./edit-utility-services.component.scss']
})
export class EditUtilityServicesComponent implements OnInit {
  @Input() set serviceMasterList(value: UtilityServiceMaster[]) {
    this._serviceMasterList = value;
  }
  @Input() set dataSource(value: any) {
    this.data = value;
    this.ngOnInit();
  }
  formGroup: UntypedFormGroup;
  data: UtilityServices = <UtilityServices>{};
  isenabled: boolean;
  billDate: string;
  private _serviceMasterList: UtilityServiceMaster[] = [];
  @Output() closeEdit = new EventEmitter<boolean>();
  constructor(
    private fieldHelperService: FieldHelperService,
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private utilityServicesService: UtilityServicesService
  ) {}

  ngOnInit() {
    this.createForm();
    this.loadDefaults();
  }
  get serviceMasterList(): UtilityServiceMaster[] {
    return this._serviceMasterList;
  }
  dateFilterChange($event) {
    if ($event) {
      const billDate = this.fieldHelperService.formatDateValueToEst($event, 'MM-DD-yyyy');
      this.formGroup.controls['billDate'].setValue(billDate);
    }
  }
  editDataForm() {
    this.billDate = this.data?.billDate;
    this.formGroup.controls['billDate'].setValue(this.billDate);
    this.formGroup.controls['masterId'].setValue(this.data?.masterId);
    this.formGroup.controls['isPaid'].setValue(this.data?.isPaid);
    this.formGroup.controls['mobileNumber'].setValue(this.data?.mobileNumber);
    this.formGroup.controls['name'].setValue(this.data?.name);
    this.formGroup.controls['remainderInDays'].setValue(this.data?.remainderInDays);
    this.formGroup.controls['serviceNumber'].setValue(this.data?.serviceNumber);
    this.formGroup.controls['serviceRegisteredName'].setValue(this.data?.serviceRegisteredName);
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getUtilityServicesForm();
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  onSubmit(data: UtilityServices) {
    if (this.data?.id > 0) {
      data.id = this.data?.id;
    }
    if (!this.formGroup.valid) {
      return;
    }
    this.utilityServicesService.save(data).subscribe(() => this.closeEdit.emit(true));
  }
  private loadDefaults() {
    if (this.data?.id > 0) {
      this.editDataForm();
    }
  }
}
