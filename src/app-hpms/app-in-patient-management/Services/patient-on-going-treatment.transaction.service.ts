import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';

@Injectable()
export class PatientOGoinGTreatmentTransactionService {
  private _saveCritialIllness = new Subject<boolean>();
  get saveCritialIllness(): Observable<boolean> {
    return this._saveCritialIllness.asObservable();
  }
  save(value: boolean) {
    this._saveCritialIllness.next(value);
  }
}
