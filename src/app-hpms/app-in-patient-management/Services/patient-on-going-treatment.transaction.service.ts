import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';

@Injectable()
export class PatientOGoinGTreatmentTransactionService {
  private _saveCritialIllness = new Subject<number>();
  get saveCritialIllness(): Observable<number> {
    return this._saveCritialIllness.asObservable();
  }
  save(value: number) {
    this._saveCritialIllness.next(value);
  }
}
