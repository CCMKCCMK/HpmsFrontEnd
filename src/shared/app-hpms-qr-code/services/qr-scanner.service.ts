import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { QrScannerResult } from '../model/qr-scanner-result.model';
@Injectable({ providedIn: 'root' })
export class QrScannerService {
  private _scannerResult = new Subject<any>();
  private _openScanner = new Subject<any>();
  private scannerType: any;
  qrScannerResult(): Observable<any> {
    return this._scannerResult.asObservable();
  }
  qrScannerOpenResult(): Observable<any> {
    return this._openScanner.asObservable();
  }
  setOpenScannerCamera(scannerType: any) {
    this.scannerType = scannerType;
    this._openScanner.next(true);
  }
  setQrScannerResult(scannedText: string) {
    const result: QrScannerResult = { scannedText: scannedText, scannerType: this.scannerType };
    if (result?.scannerType && result?.scannedText) {
      this._scannerResult.next(result);
    }
  }
}
