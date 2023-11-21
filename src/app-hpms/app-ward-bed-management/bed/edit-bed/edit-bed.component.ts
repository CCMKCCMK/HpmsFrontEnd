import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { BedCss } from 'app-hpms/app-ward-bed-management/constants/ward-beds-common.constant';
import { HospitalBlockService } from 'app-hpms/app-ward-bed-management/hospital-block/services/hospital-block.service';
import { HospitalFloorService } from 'app-hpms/app-ward-bed-management/hospital-floor/services/hospital-floor.service';
import { Bed } from 'app-hpms/app-ward-bed-management/model/bed.model';
import { Subscription } from 'rxjs';
import { HospitalBedService } from '../services/hospital-bed.service';
import { WardBedDesignerService } from '../services/ward-bed-designer.service';
import { ActivatedRoute } from '@angular/router';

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
  @Input() selectedBedId: number;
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
  private addNewBedSubscription: Subscription;

  constructor(
    private hospitalBedService: HospitalBedService,
    private wardBedDesignerService: WardBedDesignerService,
    private activatedRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.subscribeUpdateBedByIndex();
    this.selectedBlock = parseInt(this.activatedRoute?.snapshot?.paramMap?.get('selectedBlock'));
    this.selectedFloor = parseInt(this.activatedRoute?.snapshot?.paramMap?.get('selectedFloor'));
    this.selectedWard = parseInt(this.activatedRoute?.snapshot?.paramMap?.get('wardId'));
    this.wardType = parseInt(this.activatedRoute?.snapshot.paramMap?.get('wardType'));
    this.chargePerDay = parseInt(this.activatedRoute?.snapshot?.paramMap?.get('chargePerDay'));
    this.maxBeds = parseInt(this.activatedRoute?.snapshot?.paramMap?.get('maxBeds'));
    this.editBeds = this.selectedWard > 0 && this.maxBeds > 0;
    if (this.editBeds) {
      this.subscribeNewBeds();
    }
  }
  get beds(): Bed[] {
    return this._data;
  }
  onBedSelected($event: Bed) {
    this.onBedChange.emit($event);
  }
  ngOnDestroy(): void {
    if (this.addNewBedSubscription) {
      this.addNewBedSubscription?.unsubscribe();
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
        this.designBedsForWard(this._maxBeds);
      } else {
        this._data = data;
        let index = 1;
        this._data.forEach(x => {
          if (x?.bedid === this.selectedBedId) {
            x.bedCss = BedCss.Selected;
          }
          x.bedIndex = index;
          index++;
        });
      }
    });
  }
  private designBedsForWard(bedCount, startIndex: number = 0) {
    for (var index = startIndex; index < bedCount; index++) {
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
  private subscribeNewBeds() {
    this.addNewBedSubscription = this.wardBedDesignerService.newBeds$.subscribe(x => this.addAdditionalBeds(x));
  }
  private addAdditionalBeds(newBedCount) {
    if (this._data?.length <= 0) {
      return;
    }
    const lastBed = this._data[this._data.length - 1];
    this.designBedsForWard(newBedCount, lastBed?.bedIndex + 1);
  }
}
