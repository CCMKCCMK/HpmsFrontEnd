import { Injectable } from '@angular/core';
import { Bed } from 'app-hpms/app-ward-bed-management/model/bed.model';
import { Observable, Subject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class WardBedDesignerService {
  protected _allowsaveBeds = new Subject<boolean>();
  protected _bedIndexData = new Subject<Bed>();
  private _newBeds = new Subject<number>();
  updateBedByIndex(bedIndexData: Bed) {
    this._bedIndexData.next(bedIndexData);
  }
  updateNewBeds(newBedCount: number) {
    this._newBeds.next(newBedCount);
  }
  get bedIndexData$(): Observable<Bed> {
    return this._bedIndexData.asObservable();
  }
  get newBeds$(): Observable<number> {
    return this._newBeds.asObservable();
  }
}
