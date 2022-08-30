import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { WardBedDesignerService } from 'app-hpms/app-ward-bed-management/bed/services/ward-bed-designer.service';
import { HospitalBlockService } from 'app-hpms/app-ward-bed-management/hospital-block/services/hospital-block.service';
import { HospitalFloorService } from 'app-hpms/app-ward-bed-management/hospital-floor/services/hospital-floor.service';
import { HospitalBlock } from 'app-hpms/app-ward-bed-management/model/hospital-block.model';
import { HospitalFloor } from 'app-hpms/app-ward-bed-management/model/hospital-floor.model';
import { Ward } from 'app-hpms/app-ward-bed-management/model/ward.model';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { HospitalWardService } from '../services/hospital-ward.service';

@Component({
  selector: 'hpms-edit-ward',
  templateUrl: './edit-ward.component.html',
  styleUrls: ['./edit-ward.component.scss'],
  providers: [HospitalBlockService, HospitalFloorService]
})
export class EditWardComponent implements OnInit {
  formGroup: UntypedFormGroup;
  data: Ward = <Ward>{};
  hospitalBlocks: HospitalBlock[] = [];
  hospitalFloors: HospitalFloor[] = [];
  selectedBlock: number;
  selectedFloor: number;
  isActive = true;
  @Input() set dataSource(value: Ward) {
    this.data = value;
    this.ngOnInit();
  }
  @Output() closeEdit = new EventEmitter<boolean>();
  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private hospitalBlockService: HospitalBlockService,
    private hospitalFloorService: HospitalFloorService,
    private hospitalWardService: HospitalWardService,
    private wardBedDesignerService: WardBedDesignerService,
    private routeAccessPermissionService: RouteAccessPermissionService
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.manageWard);
  }

  ngOnInit() {
    this.loadDefaults();
  }
  editDataForm() {
    this.formGroup.controls['wardname'].setValue(this.data?.wardname);
    this.formGroup.controls['wardtype'].setValue(this.data?.wardtype);
    this.formGroup.controls['maxbeds'].setValue(this.data?.maxbeds);
    this.formGroup.controls['chargeperday'].setValue(this.data?.chargeperday);
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getHospitalFloorForm();
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  hospitalBlockChange() {
    if (this.selectedBlock > -1) {
      this.hospitalFloorService.getAllByBlockId(this.selectedBlock).subscribe(data => (this.hospitalFloors = data));
    }
  }
  onSubmit(data: Ward) {
    data.floorid = this.data.floorid || this.selectedFloor;
    if (this.data?.floorid > 0) {
      data.floorid = this.data.floorid;
    }
    if (!this.formGroup.valid) {
      return;
    }
    this.hospitalWardService.save(data).subscribe(() => this.closeEdit.emit(true));
  }
  get maxBeds() {
    return this.data?.maxbeds;
  }
  get wardId() {
    return this.data?.wardid;
  }
  private loadDefaults() {
    this.createForm();
    this.hospitalBlockService.getAll().subscribe(data => {
      this.hospitalBlocks = data;
      if (this.data?.wardid > 0) {
        this.editDataForm();
      }
    });
  }
}
