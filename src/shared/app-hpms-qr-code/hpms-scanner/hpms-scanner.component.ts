import { Component, OnInit, ViewChild } from '@angular/core';
import { BarcodeFormat } from '@zxing/library';
import { ZXingScannerComponent } from '@zxing/ngx-scanner';
@Component({
  selector: 'hpms-scanner',
  templateUrl: './hpms-scanner.component.html',
  styleUrls: ['./hpms-scanner.component.scss']
})
export class HpmsScannerComponent implements OnInit {
  scannerEnabled = true;
  allowedFormats = [BarcodeFormat.QR_CODE, BarcodeFormat.EAN_13, BarcodeFormat.CODE_128, BarcodeFormat.DATA_MATRIX /*, ...*/];
  @ViewChild('scanner', { static: false })
  scanner: ZXingScannerComponent;

  ngOnInit(): void {
    this.scanner = new ZXingScannerComponent();
    if (this.scanner.hasDevices) {
      this.startScan();
    }
  }
  camerasFoundHandler($event) {}
  camerasNotFoundHandler($event) {}
  scanSuccessHandler($event) {
    this.resetScanner();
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
    this.scanner.updateVideoInputDevices().then(devices => {
      this.scanner.device = devices[0];
    });
    this.scanner.tryHarder = true; // ************* Line moved
    this.scanner.askForPermission().then(permission => {
      console.log('Permissions response: ' + permission);
    });
  }
  private resetScanner() {
    this.scanner.reset();
  }
}
