import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Bed } from 'app-hpms/app-ward-bed-management/model/bed.model';
import { WardBedDesignerService } from '../services/ward-bed-designer.service';

@Component({
  selector: 'hpms-bed-card',
  templateUrl: './bed-card.component.html',
  styleUrls: ['./bed-card.component.scss']
})
export class BedCardComponent implements OnInit {
  @Input() set data(value: Bed) {
    this._data = value;
  }
  @Output() onBedSelected = new EventEmitter<Bed>();
  private _data: Bed;
  customPrice: number;
  isActive: boolean = true;
  constructor(private wardBedDesignerService: WardBedDesignerService) {}

  ngOnInit(): void {}
  get data() {
    return this._data;
  }
  delete() {
    this._data.isDeleted = true;
    this.updateBedDetails();
  }
  setCustomPrice($event) {
    const price = $event?.target?.value;
    if (price > 0) {
      this._data.chargeperday = price;
      this.updateBedDetails();
    }
  }
  setStatus($event) {
    const status = $event?.target?.checked;
    this._data.isActive = this.isActive;
    this.updateBedDetails();
  }
  selectBed() {
    this.onBedSelected.emit(this._data);
    this.updateBedDetails();
  }
  private updateBedDetails() {
    this.wardBedDesignerService.updateBedByIndex(this._data);
  }
}
