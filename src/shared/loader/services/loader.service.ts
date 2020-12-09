import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoaderService {
  loaderState$ = new BehaviorSubject<boolean>(false);
  httpCallCount = 0;

  constructor() {}

  show() {
    this.httpCallCount++;
    this.loaderState$.next(true);
  }

  hide() {
    this.httpCallCount--;
    if (this.httpCallCount <= 0) {
      setTimeout(() => {
        this.loaderState$.next(false);
      }, 1000);
      this.httpCallCount = 0;
    }
  }
}
