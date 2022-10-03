import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { HospitalBlockService } from 'app-hpms/app-ward-bed-management/hospital-block/services/hospital-block.service';
import { HospitalFloorService } from 'app-hpms/app-ward-bed-management/hospital-floor/services/hospital-floor.service';
import { Bed } from 'app-hpms/app-ward-bed-management/model/bed.model';
import { HospitalBlock } from 'app-hpms/app-ward-bed-management/model/hospital-block.model';
import { HospitalFloor } from 'app-hpms/app-ward-bed-management/model/hospital-floor.model';
import { Ward } from 'app-hpms/app-ward-bed-management/model/ward.model';
import { HospitalWardService } from 'app-hpms/app-ward-bed-management/ward/services/hospital-ward.service';
import { forkJoin, Subscription } from 'rxjs';
import { concatMap, tap } from 'rxjs/operators';
import { HospitalBedService } from '../services/hospital-bed.service';
import { WardBedDesignerService } from '../services/ward-bed-designer.service';

@Component({
  selector: 'hpms-edit-bed',
  templateUrl: './edit-bed.component.html',
  styleUrls: ['./edit-bed.component.scss'],
  providers: [HospitalBlockService, HospitalFloorService, HospitalBedService]
})
export class EditBedComponent implements OnInit, OnDestroy {
  @Output() onBedChange = new EventEmitter<Bed>();
  hospitalBlocks: HospitalBlock[] = [];
  hospitalFloors: HospitalFloor[] = [];
  hospitalWards: Ward[] = [];
  selectedBlock: number;
  selectedFloor: number;
  selectedWard: number;
  private _data: Bed[] = [];
  private _maxBeds: number;
  private maxBeds: number = 0;
  private bedIndexSubscription: Subscription;
  private bedInitSubscription: Subscription;

  constructor(
    private hospitalBlockService: HospitalBlockService,
    private hospitalFloorService: HospitalFloorService,
    private hospitalWardService: HospitalWardService,
    private hospitalBedService: HospitalBedService,
    private wardBedDesignerService: WardBedDesignerService
  ) {}

  ngOnInit(): void {
    this.subscribeUpdateBedByIndex();
  }
  get beds(): Bed[] {
    return this._data;
  }
  onBedSelected($event: Bed) {
    this.onBedChange.emit($event);
  }
  ngOnDestroy(): void {
    if (this.bedInitSubscription) {
      this.bedInitSubscription?.unsubscribe();
    }
    if (this.bedIndexSubscription) {
      this.bedIndexSubscription?.unsubscribe();
    }
  }
  get maxBedsInWard(): number {
    return this._maxBeds;
  }
  hospitalBlockChange() {
    this._maxBeds = 0;
    this.hospitalFloorService.getAllByBlockId(this.selectedBlock).subscribe(data => (this.hospitalFloors = data));
  }
  hospitalFloorChange() {
    this._maxBeds = 0;
    this.hospitalWardService.getAllByFloorId(this.selectedFloor).subscribe(data => (this.hospitalWards = data));
  }
  hospitalWardChange() {
    const ward = this.hospitalWards?.find(x => x?.wardid === this.selectedWard);
    if (ward) {
      this._maxBeds = ward?.maxbeds;
      this.initBedsOnChange();
    }
  }
  private initBedsOnChange() {
    this.bedInitSubscription = this.wardBedDesignerService
      .maxBeds()
      .pipe(
        tap(maxBeds => {
          this.maxBeds = maxBeds;
        }),
        concatMap(() => this.hospitalBedService.getAllByWardId(this.wardBedDesignerService.wardId))
      )
      .subscribe(data => {
        if (!data || data?.length === 0) {
          this.designBedsForWard();
        } else {
          this._data = data;
        }
      });
    this.hospitalBlockService.getAll().subscribe(data => {
      this.hospitalBlocks = data;
    });
  }
  private designBedsForWard() {
    for (var index = 0; index < this.maxBeds; index++) {
      this._data.push({
        bedid: 0,
        wardid: this.wardBedDesignerService.wardId,
        bedno: '',
        bedtype: 0,
        chargeperday: 0,
        inheritwardcharge: true,
        isoccupied: false
      });
    }
  }
  private subscribeUpdateBedByIndex() {
    this.bedIndexSubscription = this.wardBedDesignerService.bedIndexData$.subscribe(bed => {
      if (bed?.isDeleted) {
        this._data = this._data?.filter(x => x?.bedIndex !== bed?.bedIndex);
        return;
      }
      this._data.forEach(item => {
        if (item.bedIndex === bed?.bedIndex) {
          item.chargeperday = bed?.chargeperday;
          item.isActive = bed?.isActive;
          item.inheritwardcharge = bed?.inheritwardcharge;
        }
      });
    });
  }
}
