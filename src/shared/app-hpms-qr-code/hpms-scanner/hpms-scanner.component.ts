import { Component, Input, ViewChild } from '@angular/core';
import { BarcodeFormat } from '@zxing/library';
import { ZXingScannerComponent } from '@zxing/ngx-scanner';
@Component({
  selector: 'hpms-scanner',
  templateUrl: './hpms-scanner.component.html',
  styleUrls: ['./hpms-scanner.component.scss']
})
export class HpmsScannerComponent {
  scannerEnabled = true;
  opened = false;
  @Input() set OpenScannerWindow(value: boolean) {
    if (value) {
      this.opened = value;
      this.initScanner();
    }
  }
  allowedFormats = [BarcodeFormat.QR_CODE, BarcodeFormat.EAN_13, BarcodeFormat.CODE_128, BarcodeFormat.DATA_MATRIX /*, ...*/];
  @ViewChild('scanner', { static: false })
  scanner: ZXingScannerComponent;

  camerasFoundHandler($event) {}
  camerasNotFoundHandler($event) {
    debugger;
  }
  scanSuccessHandler($event) {
    debugger;
    // this.resetScanner();
  }
  scanErrorHandler($event) {
    this.resetScanner();
  }
  scanFailureHandler($event) {
    this.resetScanner();
  }
  scanCompleteHandler($event) {
    this.resetScanner();
  }

  startScan() {
    const scanner = this.scanner;
    this.scanner.updateVideoInputDevices().then(devices => {
      if (devices && devices.length > 0 && this.scanner?.device) {
        scanner.device = devices[0];
      }
    });
    this.scanner.tryHarder = true; // ************* Line moved
    this.scanner.askForPermission().then(permission => {
      console.log('Permissions response: ' + permission);
    });
  }
  close() {
    this.opened = false;
    this.resetScanner();
  }

  private initScanner(): void {
    this.scanner = new ZXingScannerComponent();
    if (this.scanner.hasDevices) {
      this.startScan();
    }
  }
  private resetScanner() {
    this.scanner?.reset();
  }
}
