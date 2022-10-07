import { Injectable } from '@angular/core';
import { Bed } from 'app-hpms/app-ward-bed-management/model/bed.model';
import { Observable, Subject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class WardBedDesignerService {
  protected _allowsaveBeds = new Subject<boolean>();
  protected _bedIndexData = new Subject<Bed>();
  private _wardId: number;
  updateBedByIndex(bedIndexData: Bed) {
    this._bedIndexData.next(bedIndexData);
  }
  get bedIndexData$(): Observable<Bed> {
    return this._bedIndexData.asObservable();
  }
}
