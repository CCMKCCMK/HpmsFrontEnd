import { AfterViewInit, Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { ZXingScannerComponent } from '@zxing/ngx-scanner';
import { delay, tap } from 'rxjs/operators';
import { filter } from 'rxjs/operators';
import { QrScannerService } from '../services/qr-scanner.service';
@Component({
  selector: 'hpms-scanner',
  templateUrl: './hpms-scanner.component.html',
  styleUrls: ['./hpms-scanner.component.scss']
})
export class HpmsScannerComponent implements AfterViewInit {
  scannerEnabled = true;
  opened = false;
  @Input() set OpenScannerWindow(value: boolean) {
    if (value) {
      this.opened = value;
    }
  }
  @Output() scannedText: EventEmitter<any> = new EventEmitter();

  @ViewChild('scanner', { static: false })
  scanner: ZXingScannerComponent;

  constructor(private qrScannerService: QrScannerService) {
    this.subscribeScanner();
  }
  ngAfterViewInit() {
    this.initScanner();
  }

  scanSuccessHandler($event) {
    this.close();
    this.qrScannerService.setQrScannerResult($event);
    this.scannedText.emit($event);
  }

  startScan() {
    this.scanner.updateVideoInputDevices().then(devices => {
      if (devices && devices.length > 0 && this.scanner?.device) {
        this.scanner.device = devices[0];
      }
    });
    this.scanner.askForPermission().then(permission => {
      this.scanner.tryHarder = false;
      console.log('Permissions response: ' + permission);
    });
  }

  close() {
    this.opened = false;
    this.scannerEnabled = false;
    this.scanner?.scanStop();
    this.resetScanner();
  }

  private initScanner(): void {
    if (this.scanner?.hasDevices) {
      this.startScan();
    }
  }
  private resetScanner() {
    this.scanner?.reset();
  }
  private subscribeScanner() {
    this.qrScannerService
      .qrScannerOpenResult()
      .pipe(
        filter(x => x),
        tap(() => {
          this.scannerEnabled = true;
          this.opened = true;
        }),
        delay(200)
      )
      .subscribe(() => {
        this.initScanner();
      });
  }
}
