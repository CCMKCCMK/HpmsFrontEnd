import { AfterViewInit, Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { ZXingScannerComponent } from '@zxing/ngx-scanner';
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

  //allowedFormats = [BarcodeFormat.QR_CODE, BarcodeFormat.EAN_13, BarcodeFormat.CODE_128, BarcodeFormat.DATA_MATRIX /*, ...*/];

  @ViewChild('scanner', { static: false })
  scanner: ZXingScannerComponent;

  ngAfterViewInit(){
    this.initScanner();
  }

  scanSuccessHandler($event) {
    this.scannerEnabled = false
    this.opened = false;
    this.scanner.scanStop();
    this.resetScanner();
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
    this.scanner.scanStop();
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
}
