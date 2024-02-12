import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { FieldHelperService } from '@shared/services/field-helper.service';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { DischargeBillDetails } from '../model/discharge-bill-details.model';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { DischargeBillDetailService } from '../service/discharge-bill-detail.service';

@Component({
  selector: 'hpms-edit-discharge-bill-details',
  templateUrl: './edit-discharge-bill-details.component.html',
  styleUrls: ['./edit-discharge-bill-details.component.scss']
})
export class EditDischargeBillDetailsComponent implements OnInit {
  formGroup: UntypedFormGroup;
  @Input() set data(value: DischargeBillDetails) {
    this._data = value;
  }

  @Input() set masterId(value: number) {
    this._masterId = value;
  }
  @Output() closeEdit = new EventEmitter();
  private _data: DischargeBillDetails = <DischargeBillDetails>{};
  private _masterId: number;
  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private routeAccessPermissionService: RouteAccessPermissionService,
    private dischargeBillDetailService: DischargeBillDetailService,
    private fieldHelperService: FieldHelperService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.dischargeBill);
  }

  ngOnInit(): void {
    this.createForm();
    this.loadDefaults();
  }

  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getDischargeBillDetails();
  }
  itemDateChange($event) {
    if (this.formGroup?.controls) {
      this.formGroup.controls['itemDate'].setValue($event);
    }
  }
  editDataForm() {
    this.formGroup.controls['id'].setValue(this.data?.id);
    this.formGroup.controls['itemDate'].setValue(this.fieldHelperService.formatDateValue(this.data?.itemDate));
    this.formGroup.controls['masterId'].setValue(this.data?.masterId);
    this.formGroup.controls['particulars'].setValue(this.data?.particulars);
    this.formGroup.controls['quantity'].setValue(this.data?.quantity);
    this.formGroup.controls['rate'].setValue(this.data?.rate);
    this.formGroup.controls['subTotal'].setValue(this.data?.subTotal);
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  get data(): DischargeBillDetails {
    return this._data;
  }
  onSubmit(data: DischargeBillDetails) {
    if (this.data?.id > 0) {
      data.id = this.data.id;
    }
    data.subTotal = this.subTotal;
    data.masterId = this._masterId;
    if (!this.formGroup.valid) {
      return;
    }
    this.dischargeBillDetailService.save(data).subscribe(id => {
      data.id = id;
      this.closeEdit.emit(data);
    });
  }

  public get subTotal(): number {
    const quantity = this.formGroup.controls['quantity'].value;
    const rate = this.formGroup.controls['quantity'].value;
    const subTotal = quantity && rate ? parseFloat(quantity) * parseFloat(rate) : 0.0;
    return subTotal;
  }

  private loadDefaults() {
    if (this.data?.id > 0) {
      this.editDataForm();
    }
  }
}
