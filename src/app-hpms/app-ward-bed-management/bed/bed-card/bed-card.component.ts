import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { HelperService } from '@shared/services/helper.service';
import { HospitalWardBedType } from 'app-hpms/app-ward-bed-management/constants/hospital-ward-bed-type';
import { BedCss } from 'app-hpms/app-ward-bed-management/constants/ward-beds-common.constant';
import { Bed } from 'app-hpms/app-ward-bed-management/model/bed.model';
import { WardBedDesignerService } from '../services/ward-bed-designer.service';

@Component({
  selector: 'hpms-bed-card',
  templateUrl: './bed-card.component.html',
  styleUrls: ['./bed-card.component.scss']
})
export class BedCardComponent implements OnInit {
  @Input() editBeds: boolean;
  @Input() set data(value: Bed) {
    this._data = value;
    this.ngOnInit();
  }
  @Output() onBedSelected = new EventEmitter<Bed>();
  private _data: Bed;
  customPrice: number;
  selectedBedType: number;
  isActive: boolean = true;
  enumKeys = [];
  constructor(private wardBedDesignerService: WardBedDesignerService, private helperService: HelperService) {}

  ngOnInit(): void {
    this.enumKeys = this.helperService.getEnumsToArray(HospitalWardBedType);
    this.selectedBedType = this.data?.bedtype;
  }
  get data() {
    return this._data;
  }
  delete() {
    this._data.isDeleted = true;
    this.updateBedDetails();
  }
  setBedNo($event) {
    const bedNo = $event?.target?.value;
    if (bedNo) {
      this._data.bedno = bedNo;
      this.updateBedDetails();
    }
  }
  setCustomPrice($event) {
    const price = $event?.target?.value;
    if (price > 0) {
      this._data.chargeperday = price;
      this.updateBedDetails();
    }
  }
  bedTypeChange($event) {
    const selectedIndex = $event.options.selectedIndex;
  }
  setStatus($event) {
    const status = $event?.target?.checked;
    this._data.isActive = this.isActive;
    this.updateBedDetails();
  }
  selectBed() {
    this._data.bedCss = BedCss.Selected;
    this.onBedSelected.emit(this._data);
    this.updateBedDetails();
  }

  get bedTypes() {
    return HospitalWardBedType;
  }
  private updateBedDetails() {
    this.wardBedDesignerService.updateBedByIndex(this._data);
  }
}
