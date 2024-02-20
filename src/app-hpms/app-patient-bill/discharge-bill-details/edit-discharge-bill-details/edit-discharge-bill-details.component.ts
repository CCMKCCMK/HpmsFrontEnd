import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { FieldHelperService } from '@shared/services/field-helper.service';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { DischargeBillDetails } from '../model/discharge-bill-details.model';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { DischargeBillDetailService } from '../service/discharge-bill-detail.service';
import { BillEntityType } from 'app-hpms/app-admin/view-bill-entity-type-config/bill-entity-type-config/model/billEntityType';
import { BillEntityTypeConfigService } from 'app-hpms/app-admin/view-bill-entity-type-config/bill-entity-type-config/service/bill-entity-type-config.service';
import { of } from 'rxjs';
import { tap } from 'rxjs/operators';

@Component({
  selector: 'hpms-edit-discharge-bill-details',
  templateUrl: './edit-discharge-bill-details.component.html',
  styleUrls: ['./edit-discharge-bill-details.component.scss'],
  providers: [DischargeBillDetailService, BillEntityTypeConfigService]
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
  billEntityTypes: BillEntityType[] = [];
  selectedBillEntityType: BillEntityType;
  private _data: DischargeBillDetails = <DischargeBillDetails>{};
  private _masterId: number;
  private price: number;
  private discountAmount?: number = 0;
  private paidAmount?: number = 0;
  private _displayBillEntity = false;
  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private routeAccessPermissionService: RouteAccessPermissionService,
    private dischargeBillDetailService: DischargeBillDetailService,
    private fieldHelperService: FieldHelperService,
    private billEntityTypeConfigService: BillEntityTypeConfigService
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
    this.formGroup.controls['discountPercent'].setValue(this.data?.discountPercent);
    this.formGroup.controls['quantity'].setValue(this.data?.quantity);
    this.formGroup.controls['rate'].setValue(this.data?.rate);
    this.formGroup.controls['subTotal'].setValue(this.data?.subTotal);
  }
  displayDiagnosis($event) {
    const value = $event?.target?.checked;
    this._displayBillEntity = value;
    if (value) {
      this.loadBillEntityTypes();
    }
  }

  OnSelectedEntityChange($event: BillEntityType) {
    this.selectedBillEntityType = $event;
    if ($event) {
      this.formGroup.controls['particulars'].setValue(this.selectedBillEntityType?.entitytype);
      this.calculateAmount();
    }
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  get data(): DischargeBillDetails {
    return this._data;
  }
  get displayBillEntityCss(): string {
    return this._displayBillEntity ? 'display-bill-entity' : 'hide-bill-entity';
  }

  get disableRate(): boolean {
    return this._displayBillEntity ? true : false;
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
    const subTotal = parseFloat(this.formGroup.controls['subTotal']?.value);
    return subTotal;
  }
  calculateAmount() {
    const quantity = this.formGroup.controls['quantity']?.value;
    const discountPercent = this.formGroup.controls['discountPercent']?.value;
    if (this.selectedBillEntityType?.charge && quantity > 0) {
      const charge = this._displayBillEntity ? this.selectedBillEntityType?.charge : this.formGroup.controls['rate']?.value;
      let amount = charge * quantity;
      this.formGroup.controls['rate'].setValue(charge);
      if (discountPercent > 0) {
        const discountValue = (charge * discountPercent) / 100;
        amount = (charge - discountValue) * quantity;
      }
      this.formGroup.controls['subTotal'].setValue(amount);
    }
  }
  private loadDefaults() {
    if (this.data?.id > 0) {
      this.editDataForm();
    }
  }
  private loadBillEntityTypes() {
    if (this.billEntityTypes?.length > 0) {
      return of(this.billEntityTypes);
    }
    return this.billEntityTypeConfigService.getAll().pipe(
      tap(response => {
        this.billEntityTypes = response;
      })
    );
  }
}
