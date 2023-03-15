import { Injectable } from '@angular/core';
import { HelperService } from '@shared/services/helper.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { PrintService, UsbDriver, WebPrintDriver } from 'ng-thermal-print';
import { of } from 'rxjs';
import { catchError } from 'rxjs/internal/operators/catchError';
import { tap } from 'rxjs/internal/operators/tap';
import { ThermalPrintData } from './model/thermal-print-data.model';
@Injectable({
  providedIn: 'root'
})
export class HpmsThermalPrintingService {
  status: boolean = false;
  usbPrintDriver: UsbDriver;
  webPrintDriver: WebPrintDriver;
  ip: string = '';
  constructor(private printService: PrintService, private helperService: HelperService, private snackBarService: SnackBarService) {}

  initThermalPrinter() {
    this.usbPrintDriver = new UsbDriver();
    this.printService.isConnected.subscribe(result => {
      this.status = result;
      if (result) {
        console.log('Connected to printer!!!');
      } else {
        this.snackBarService.errorNotification('Thermal Printer Not Found', 'Not connected to printer.');
      }
    });
  }
  requestUsb() {
    return this.usbPrintDriver.requestUsb().pipe(
      tap(() => {
        this.printService.setDriver(this.usbPrintDriver, 'ESC/POS');
      }),
      catchError(() => {
        this.snackBarService.errorNotification('Thermal Printer Not Found', 'Cannot find thermal printer');
        return of({});
      })
    );
  }

  connectToWebPrint() {
    this.webPrintDriver = new WebPrintDriver(this.ip);
    this.printService.setDriver(this.webPrintDriver, 'WebPRNT');
  }

  print(thermalPrintData: ThermalPrintData) {
    this.printService.init().setBold(true).writeLine('Hello World!').setBold(false).feed(4).cut('full').flush();
  }
}
