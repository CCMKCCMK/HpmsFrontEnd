import { Injectable } from '@angular/core';
import { PrintData } from './models/print-data.model';
import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
import { PrintAction } from './constants/print-action';
pdfMake.vfs = pdfFonts.pdfMake.vfs;
@Injectable({ providedIn: 'root' })
export class HpmsPrintingService {
  private _printData: PrintData;
  private docDefinition: any = {
    watermark: { text: '', color: 'blue', opacity: 0.2, bold: false, italics: false, angle: 45, fontSize: 55 },
    content: [],
    styles: {}
  };
  defineDocument(data: PrintData) {
    this._printData = data;
    this.setDocumentStyle();
    this.defineDocumentHeader();
    this.addPdfBody();
  }
  print(printAction: PrintAction, fileName?: string) {
    if (printAction === PrintAction.download) {
      pdfMake.createPdf(this.docDefinition).download(fileName);
    }
    if (printAction === PrintAction.print) {
      pdfMake.createPdf(this.docDefinition).print();
    }
    pdfMake.createPdf(this.docDefinition).open();
  }
  addPdfFooter(addPdfFooter?: boolean) {
    if (addPdfFooter) {
      const footers = [
        {
          text: 'This is system generated document.',
          bold: true
        }
      ];
      footers.forEach(data => {
        this.docDefinition.content.push(data);
      });
    }
  }

  private addPdfBody() {
    if (this._printData && this._printData?.details?.printDetailAdditionalRows) {
      this._printData?.details?.printDetailAdditionalRows.forEach(row => {
        const newColumns = [];
        row.columns.forEach(column => {
          newColumns.push(column);
        });
        if (newColumns.length > 0) {
          this.docDefinition.content.push({
            columns: newColumns,
            margin: [0, 8, 0, 8]
          });
        }
      });
    }
  }
  private defineDocumentHeader() {
    let content = [];
    if (this._printData?.header?.logo) {
      content.push({
        image: this._printData?.header?.logo,
        fit: [50, 50],
        alignment: 'center'
      });
    }
    content.push({
      text: this._printData?.header?.title,
      fontSize: 16,
      alignment: 'center',
      color: '#3498db'
    });
    content.push({
      text: this._printData?.header?.address,
      fontSize: 14,
      alignment: 'center',
      color: '#3498db'
    });
    content.push({
      text: this._printData?.header?.contact,
      fontSize: 14,
      alignment: 'center',
      color: '#3498db'
    });
    content.push({
      text: this._printData?.header?.email,
      fontSize: 14,
      alignment: 'center',
      color: '#3498db'
    });
    if (this._printData?.header?.headerNote) {
      content.push({
        text: this._printData?.header?.headerNote,
        fontSize: 10,
        alignment: 'center',
        color: '#3498db'
      });
    }
    content.push({
      text: this._printData?.details?.invoiceSectionHeader,
      style: 'sectionHeader'
    });
    this.docDefinition.content = content;
  }

  setDocumentWaterMark() {
    if (this._printData?.watermark) {
      this.docDefinition.watermark.text = this._printData?.watermark;
    }
  }

  private setDocumentStyle() {
    this.docDefinition.styles = {
      sectionHeader: {
        bold: true,
        decoration: 'underline',
        fontSize: 12,
        color: '#3498db',
        margin: [0, 15, 0, 15]
      }
    };
  }
}
