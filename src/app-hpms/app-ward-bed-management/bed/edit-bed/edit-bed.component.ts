import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { BedCss } from 'app-hpms/app-ward-bed-management/constants/ward-beds-common.constant';
import { HospitalBlockService } from 'app-hpms/app-ward-bed-management/hospital-block/services/hospital-block.service';
import { HospitalFloorService } from 'app-hpms/app-ward-bed-management/hospital-floor/services/hospital-floor.service';
import { Bed } from 'app-hpms/app-ward-bed-management/model/bed.model';
import { Subscription } from 'rxjs';
import { HospitalBedService } from '../services/hospital-bed.service';
import { WardBedDesignerService } from '../services/ward-bed-designer.service';

@Component({
  selector: 'hpms-edit-bed',
  templateUrl: './edit-bed.component.html',
  styleUrls: ['./edit-bed.component.scss'],
  providers: [HospitalBlockService, HospitalFloorService, HospitalBedService]
})
export class EditBedComponent implements OnInit, OnDestroy {
  @Input() selectedBlock: number;
  @Input() selectedFloor: number;
  @Input() selectedWard: number;
  @Input() wardType: number;
  @Input() chargePerDay: number;
  @Input() editBeds: boolean;
  @Input() set maxBeds(value: number) {
    this._maxBeds = value;
    this.initBedsOnChange();
  }
  @Output() onBedChange = new EventEmitter<Bed>();

  private _data: Bed[] = [];
  private _maxBeds: number;
  private bedIndexSubscription: Subscription;
  private bedInitSubscription: Subscription;

  constructor(private hospitalBedService: HospitalBedService, private wardBedDesignerService: WardBedDesignerService) {}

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
  saveBeds() {
    this.hospitalBedService.saveBeds(this._data).subscribe();
  }
  get maxBedsInWard(): number {
    return this._maxBeds;
  }
  get disableSave(): any {
    let hasEmptyFields = this._data.some(x => !x.bedno || x.bedtype === -1 || x.chargeperday <= 0);
    return hasEmptyFields;
  }
  private initBedsOnChange() {
    this._data = [];
    this.hospitalBedService.getAllByWardId(this.selectedWard).subscribe(data => {
      if (!data || !data.hasOwnProperty('length') || data?.length === 0) {
        this.designBedsForWard();
      } else {
        this._data = data;
      }
    });
  }
  private designBedsForWard() {
    for (var index = 0; index < this._maxBeds; index++) {
      this._data.push({
        bedid: 0,
        wardid: this.selectedWard,
        bedno: 'BED ' + index + 1,
        bedtype: this.wardType,
        chargeperday: this.chargePerDay,
        inheritwardcharge: true,
        isoccupied: false,
        bedIndex: index,
        bedCss: BedCss.Available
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
          item.bedCss = item.bedCss === BedCss.Available ? BedCss.Selected : item.bedCss;
        } else {
          item.bedCss = item.bedCss === BedCss.Selected ? BedCss.Available : item.bedCss;
        }
      });
    });
  }
}
