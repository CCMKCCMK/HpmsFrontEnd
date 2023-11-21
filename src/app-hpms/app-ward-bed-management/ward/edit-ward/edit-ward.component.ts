import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { HpmsFormBuilderService } from '@reusables/form-builder.service';
import { HelperService } from '@shared/services/helper.service';
import { WardBedDesignerService } from 'app-hpms/app-ward-bed-management/bed/services/ward-bed-designer.service';
import { HospitalWardBedType } from 'app-hpms/app-ward-bed-management/constants/hospital-ward-bed-type';
import { HospitalBlockService } from 'app-hpms/app-ward-bed-management/hospital-block/services/hospital-block.service';
import { HospitalFloorService } from 'app-hpms/app-ward-bed-management/hospital-floor/services/hospital-floor.service';
import { HospitalBlock } from 'app-hpms/app-ward-bed-management/model/hospital-block.model';
import { HospitalFloor } from 'app-hpms/app-ward-bed-management/model/hospital-floor.model';
import { Ward } from 'app-hpms/app-ward-bed-management/model/ward.model';
import { RoutePaths } from 'app-hpms/constants/App.Enums';
import { HpmsGlobalConstant } from 'app-hpms/constants/hpms-global.constants';
import { RouteAccessPermissionService } from 'app-hpms/services/route-access-permission.service';
import { tap } from 'rxjs/operators';
import { HospitalWardService } from '../services/hospital-ward.service';
import { Router } from '@angular/router';

@Component({
  selector: 'hpms-edit-ward',
  templateUrl: './edit-ward.component.html',
  styleUrls: ['./edit-ward.component.scss'],
  providers: [HospitalBlockService, HospitalFloorService, HospitalWardService]
})
export class EditWardComponent implements OnInit {
  @Input() set dataSource(value: Ward) {
    this.data = value;
    this.ngOnInit();
  }
  @Output() closeEdit = new EventEmitter<boolean>();
  formGroup: UntypedFormGroup;
  data: Ward = <Ward>{};
  hospitalBlocks: HospitalBlock[] = [];
  hospitalFloors: HospitalFloor[] = [];
  selectedBlock: number;
  selectedFloor: number;
  selectedWardType: number;
  isActive = true;
  enumKeys = [];
  constructor(
    private hpmsFormBuilderService: HpmsFormBuilderService,
    private hospitalBlockService: HospitalBlockService,
    private hospitalFloorService: HospitalFloorService,
    private hospitalWardService: HospitalWardService,
    private wardBedDesignerService: WardBedDesignerService,
    private routeAccessPermissionService: RouteAccessPermissionService,
    private helperService: HelperService,
    private router: Router
  ) {
    this.routeAccessPermissionService.setRouteAccess(RoutePaths.wardHome);
  }

  ngOnInit() {
    this.loadDefaults();
  }
  editDataForm() {
    this.selectedWardType = this.data?.wardtype;
    this.selectedBlock = this.data?.blockId;
    this.loadFloors().subscribe(() => (this.selectedFloor = this.data?.floorid));
    this.formGroup.controls['wardname'].setValue(this.data?.wardname);
    this.formGroup.controls['wardtype'].setValue(this.selectedWardType);
    this.formGroup.controls['maxbeds'].setValue(this.data?.maxbeds);
    this.formGroup.controls['chargeperday'].setValue(this.data?.chargeperday);
  }
  createForm() {
    this.formGroup = this.hpmsFormBuilderService.getHospitalWardForm();
  }
  getErrorMessage() {
    return HpmsGlobalConstant.requiredAlert;
  }
  hospitalBlockChange($event) {
    const selectedIndex = $event.options.selectedIndex;
    if (selectedIndex > -1) {
      this.selectedBlock = this.hospitalBlocks[selectedIndex - 1]?.blockid;
      this.loadFloors().subscribe();
    }
  }
  hospitalFloorChange($event) {
    const selectedIndex = $event.options.selectedIndex;
    if (selectedIndex > -1) {
      this.selectedFloor = this.hospitalFloors[selectedIndex - 1]?.floorid;
    }
  }
  onSubmit(data: Ward) {
    data.floorid = this.data.floorid || this.selectedFloor;
    if (this.data?.wardid > 0) {
      data.wardid = this.data.wardid;
    }
    if (!this.formGroup.valid) {
      return;
    }
    this.hospitalWardService.save(data).subscribe(wardId => {
      this.data.wardid = wardId;
      this.router.navigate([
        'wardHome/editBed',
        this.selectedBlock,
        this.selectedFloor,
        this.wardId,
        this.maxBeds,
        this.wardType,
        this.chargePerDay
      ]);
      // this.closeEdit.emit(false);
    });
  }
  addNewBeds($event) {
    const newBed = parseInt($event);
    const noNewBeds = isNaN(newBed);
    if (noNewBeds) {
      return;
    }
    this.wardBedDesignerService.updateNewBeds(newBed);
  }
  get maxBeds(): number {
    return this.data ? parseInt(this.formGroup?.controls['maxbeds']?.value) : 0;
  }
  get editBeds(): boolean {
    return this.data?.wardid > 0 && Boolean(this.formGroup?.controls['maxbeds']?.value);
  }
  get wardType(): number {
    return parseInt(this.formGroup?.controls['wardtype']?.value);
  }

  get getWidth(): any {
    return this.helperService.getWidth;
  }
  get chargePerDay(): number {
    return parseInt(this.formGroup?.controls['chargeperday']?.value);
  }
  get isEdit() {
    return this.data?.wardid > 0;
  }
  get wardId() {
    return this.data?.wardid;
  }
  get wardTypes() {
    return HospitalWardBedType;
  }
  private loadFloors() {
    return this.hospitalFloorService.getAllByBlockId(this.selectedBlock).pipe(tap(data => (this.hospitalFloors = data)));
  }
  private loadDefaults() {
    this.createForm();
    this.enumKeys = this.helperService.getEnumsToArray(HospitalWardBedType);
    this.hospitalBlockService.getAll().subscribe(data => {
      this.hospitalBlocks = data;
      if (this.data?.wardid > 0) {
        this.editDataForm();
      }
    });
  }
}
