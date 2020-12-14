import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoaderService {
  private _loaderState$ = new Subject<boolean>();
  httpCallCount = 0;

  constructor() {}
  get displayLoader$(): Observable<boolean> {
    return this._loaderState$.asObservable();
  }

  show() {
    this.httpCallCount++;
    this._loaderState$.next(true);
  }

  hide() {
    this.httpCallCount--;
    if (this.httpCallCount <= 0) {
      setTimeout(() => {
        this._loaderState$.next(false);
      }, 1000);
      this.httpCallCount = 0;
    }
  }
}
