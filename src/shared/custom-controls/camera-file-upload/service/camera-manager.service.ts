import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { CameraActions } from '../model/camera-actions';

@Injectable({ providedIn: 'root' })
export class CameraManagerService {
  private _hasPermission$ = new Subject<CameraActions>();
  get cameraAction$(): Observable<CameraActions> {
    return this._hasPermission$.asObservable();
  }
  resetCamera() {
    this._hasPermission$.next(CameraActions.Stop);
  }
  invoke(action: CameraActions) {
    this._hasPermission$.next(action);
  }
}
