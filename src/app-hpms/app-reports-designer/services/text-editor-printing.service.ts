import { Injectable } from '@angular/core';
import { HtmltPdfConverter } from '@shared/custom-controls/htmlt-pdf/htmlt-pdf.converter';
@Injectable({ providedIn: 'root' })
export class TextEditorPrintingService {
  print(htmlString, reportName) {
    const elem = document.getElementById('reportPrintDiv');
    elem.innerHTML = htmlString;
    const htmlConverter = new HtmltPdfConverter();
    htmlConverter.captureScreen('reportPrintDiv', reportName);
  }
  clearAfterPrint() {
    setTimeout(() => {
      const elem = document.getElementById('reportPrintDiv');
      elem.innerHTML = '';
    }, 300);
  }
}
