import { Injectable } from '@angular/core';
import { Bed } from 'app-hpms/app-ward-bed-management/model/bed.model';
import { Observable, Subject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class WardBedDesignerService {
  protected _maxBeds = new Subject<number>();
  protected _allowsaveBeds = new Subject<boolean>();
  protected _beds = new Subject<Bed[]>();
  protected _bedIndexData = new Subject<Bed>();
  private _wardId: number;
  updateMaxBeds(maxBeds: number) {
    this._maxBeds.next(maxBeds);
  }
  maxBeds(): Observable<number> {
    return this._maxBeds.asObservable();
  }
  updateAllowSaveBeds(value: boolean) {
    this._allowsaveBeds.next(value);
  }
  updateBedDetails(beds: Bed[]) {
    this._beds.next(beds);
  }
  updateBedByIndex(bedIndexData: Bed) {
    this._bedIndexData.next(bedIndexData);
  }
  get beds$(): Observable<Bed[]> {
    return this._beds.asObservable();
  }
  get allowSaveBeds$(): Observable<boolean> {
    return this._allowsaveBeds.asObservable();
  }
  set wardId(wardId: number) {
    this._wardId = wardId;
  }
  get wardId(): number {
    return this._wardId;
  }
  get bedIndexData$(): Observable<Bed> {
    return this._bedIndexData.asObservable();
  }
}
