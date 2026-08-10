import { Injectable } from '@angular/core';
import { HtmltPdfConverter } from '@shared/custom-controls/htmlt-pdf/htmlt-pdf.converter';
import { saveAs } from 'file-saver';

@Injectable({ providedIn: 'root' })
export class TextEditorPrintingService {
  print(htmlString, reportName) {
    const elem = document.getElementById('reportPrintDiv');
    if (elem) {
      elem.innerHTML = htmlString;
      const htmlConverter = new HtmltPdfConverter();
      htmlConverter.captureScreen('reportPrintDiv', reportName);
    }
  }

  clearAfterPrint() {
    setTimeout(() => {
      const elem = document.getElementById('reportPrintDiv');
      if (elem) {
        elem.innerHTML = '';
      }
    }, 300);
  }

  downloadWord(htmlString: string, reportName: string) {
    const header = `<html xmlns:o='urn:schemas-microsoft-com:office:office' 
          xmlns:w='urn:schemas-microsoft-com:office:word' 
          xmlns='http://www.w3.org/TR/REC-html40'>
          <head><meta charset='utf-8'><title>${reportName}</title>
          <style>
            body { font-family: 'Calibri', 'Arial', sans-serif; font-size: 11pt; line-height: 1.5; color: #333; }
            h1, h2, h3 { color: #0f4c81; font-family: 'Calibri', 'Arial', sans-serif; }
            table { border-collapse: collapse; width: 100%; margin-top: 10px; margin-bottom: 10px; }
            th, td { border: 1px solid #cbd5e1; padding: 6px 10px; text-align: left; }
            th { background-color: #f1f5f9; color: #0f4c81; font-weight: bold; }
            .header-banner { background-color: #0f4c81; color: white; padding: 10px; font-size: 14pt; }
            .impression-box { background-color: #eff6ff; border-left: 4px solid #0072a3; padding: 10px; }
          </style>
          </head><body>`;
    const footer = `</body></html>`;
    const sourceHTML = header + (htmlString || '<p>Empty Report</p>') + footer;

    const blob = new Blob(['\ufeff', sourceHTML], {
      type: 'application/msword'
    });

    const cleanFileName = reportName ? reportName.replace(/[^a-zA-Z0-9_-]/g, '_') : 'Medical_Report';
    const finalName = cleanFileName.endsWith('.docx') || cleanFileName.endsWith('.doc') ? cleanFileName : `${cleanFileName}.docx`;
    saveAs(blob, finalName);
  }
}
