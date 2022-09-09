import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { Bed } from 'app-hpms/app-ward-bed-management/model/bed.model';
import { Subscription } from 'rxjs';
import { concatMap, tap } from 'rxjs/operators';
import { HospitalBedService } from '../services/hospital-bed.service';
import { WardBedDesignerService } from '../services/ward-bed-designer.service';

@Component({
  selector: 'hpms-edit-bed',
  templateUrl: './edit-bed.component.html',
  styleUrls: ['./edit-bed.component.scss'],
  providers: [HospitalBedService]
})
export class EditBedComponent implements OnInit, OnDestroy {
  @Input() maxBedsInWard: number;
  @Input() wardId: number;
  @Output() onBedChange = new EventEmitter<Bed>();
  private _data: Bed[] = [];
  private maxBeds: number = 0;
  private bedIndexSubscription: Subscription;
  private bedInitSubscription: Subscription;

  constructor(private hospitalBedService: HospitalBedService, private wardBedDesignerService: WardBedDesignerService) {}

  ngOnInit(): void {
    this.subscribeUpdateBedByIndex();
    this.initBedsOnChange();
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
