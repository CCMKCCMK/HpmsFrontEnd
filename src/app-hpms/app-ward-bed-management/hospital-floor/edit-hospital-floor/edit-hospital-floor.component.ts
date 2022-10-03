import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { HospitalBlockService } from 'app-hpms/app-ward-bed-management/hospital-block/services/hospital-block.service';
import { HospitalBlock } from 'app-hpms/app-ward-bed-management/model/hospital-block.model';
import { HospitalFloor } from 'app-hpms/app-ward-bed-management/model/hospital-floor.model';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { HospitalFloorService } from '../services/hospital-floor.service';

@Component({
  selector: 'hpms-edit-hospital-floor',
  templateUrl: './edit-hospital-floor.component.html',
  styleUrls: ['./edit-hospital-floor.component.scss'],
  providers: [HospitalBlockService, HospitalFloorService]
})
export class EditHospitalFloorComponent implements OnInit {
  formGroup: UntypedFormGroup;
  data: HospitalFloor = <HospitalFloor>{};
  hospitalBlocks: HospitalBlock[] = [];
  selectedBlock: number;
  isActive = true;
  @Input() set dataSource(value: HospitalFloor) {
    this.data = value;
    this.ngOnInit();
  }
  @Output() closeEdit = new EventEmitter<boolean>();
  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private hospitalBlockService: HospitalBlockService,
    private hospitalFloorService: HospitalFloorService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.manageWard);
  }

  ngOnInit() {
    this.loadDefaults();
  }
  editDataForm() {
    this.formGroup.controls['floorname'].setValue(this.data?.floorname);
    this.formGroup.controls['maxwards'].setValue(this.data?.maxwards);
    this.selectedBlock = this.data?.blockid;
    this.formGroup.controls['blockid'].setValue(this.selectedBlock);
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getHospitalFloorForm();
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  hospitalBlockChange() {
    if (this.selectedBlock > -1) {
    }
  }
  onSubmit(data: HospitalFloor) {
    data.blockid = this.data.blockid || this.selectedBlock;
    if (this.data?.floorid > 0) {
      data.floorid = this.data.floorid;
    }
    if (!this.formGroup.valid) {
      return;
    }
    this.hospitalFloorService.save(data).subscribe(() => this.closeEdit.emit(true));
  }
  private loadDefaults() {
    this.createForm();
    this.hospitalBlockService.getAll().subscribe(data => {
      this.hospitalBlocks = data;
      if (this.data?.blockid > 0) {
        this.editDataForm();
      }
    });
  }
}
