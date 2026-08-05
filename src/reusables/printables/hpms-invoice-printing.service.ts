import { Injectable } from '@angular/core';
import { PrintData } from './models/print-data.model';
import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
import { PrintAction } from './constants/print-action';
import { AppCustomSettingsService } from 'app-hpms/commons/services/app-custom-settings.service';
import { HpmsDotMatrixPrintingService } from './hpms-dot-matrix-printing.service';
pdfMake.vfs = pdfFonts.pdfMake.vfs;
@Injectable({ providedIn: 'root' })
export class HpmsInvoicePrintingService {
  private _printData: PrintData;
  private defaultFontSize = 8;
  private docDefinition: any = {
    watermark: { text: '', color: 'blue', opacity: 0.2, bold: false, italics: false, angle: 45, fontSize: 25 },
    content: [],
    styles: {}
  };
  constructor(private appCustomSettingsService: AppCustomSettingsService,
    private hpmsDotMatrixPrintingService: HpmsDotMatrixPrintingService
  ) {
    this.defaultFontSize = appCustomSettingsService?.settings?.invoiceDefaultFontSize;
  }
  defineDocument(data: PrintData) {
    if (this.appCustomSettingsService?.settings?.onlyDotMatrixPrinting) {
      this.hpmsDotMatrixPrintingService.defineDocument(data);
      this.hpmsDotMatrixPrintingService.print(this.appCustomSettingsService?.settings?.dotMatrixPrinterName).then(() => {

      });
      return;
    }
    this._printData = data;
    this.setDocumentWaterMark();
    this.setDocumentStyle();
    this.defineDocumentHeader();
    this.setDocumentDetail();
    this.defineInvoiceDetails();
    if (!data?.removeHappyString) {
      this.setHappyString();
    }
    this.setFooter();
  }
  print(printAction: PrintAction, fileName?: string) {
    if (this.appCustomSettingsService?.settings?.onlyDotMatrixPrinting) {
      return;
    }
    if (printAction === PrintAction.download) {
      pdfMake.createPdf(this.docDefinition).download(fileName);
      return;
    }
    if (printAction === PrintAction.print) {
      pdfMake.createPdf(this.docDefinition).print();
      return;
    }
    pdfMake.createPdf(this.docDefinition).open();
  }
  setDocumentStyle() {
    this.docDefinition.styles = {
      sectionHeader: {
        bold: true,
        decoration: 'underline',
        fontSize: this.defaultFontSize,

        margin: [0, 10, 0, 10]
      }
    };
  }
  private setDocumentDetail() {
    this.addAdditionalDetailRows();
  }
  private setFooter() {
    const footers = [
      {
        text: 'This is system generated document.',
        bold: true,
        fontSize: this.defaultFontSize
      }
    ];
    footers.forEach(data => {
      this.docDefinition.content.push(data);
    });
  }

  private addAdditionalDetailRows() {
    if (this._printData && this._printData?.details?.printDetailAdditionalRows) {
      this._printData?.details?.printDetailAdditionalRows.forEach(row => {
        const newColumns = [];
        row.columns.forEach(column => {
          newColumns.push({ text: column, fontSize: this.defaultFontSize });
        });
        if (newColumns.length > 0) {
          this.docDefinition.content.push({
            columns: newColumns,
            margin: [0, 3, 0, 3]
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
        margin: [0, -8],
        alignment: 'center'
      });
    }
    content.push(
      {
        text: '',
        margin: [0, -8]
      },
      {
        text: this._printData?.header?.title,
        fontSize: this.defaultFontSize,
        alignment: 'left'
      },
      {
        text: this._printData?.header?.address,
        fontSize: this.defaultFontSize,
        alignment: 'left'
      },
      {
        text: this._printData?.header?.contact,
        fontSize: this.defaultFontSize,
        alignment: 'left'
      },
      {
        text: this._printData?.header?.email,
        fontSize: this.defaultFontSize,
        alignment: 'left'
      }
    );
    if (this._printData?.header?.gst) {
      content.push({
        text: this._printData?.header?.gst,
        fontSize: this.defaultFontSize,
        alignment: 'left'
      });
    }
    if (this._printData?.header?.headerNote) {
      content.push({
        text: this._printData?.header?.headerNote,
        fontSize: this.defaultFontSize,
        alignment: 'center',
        color: '#3498db'
      });
    }
    content.push({
      columns: [{ qr: this._printData?.details?.qrContent, fit: '80', margin: [0, -60], alignment: 'right' }]
    });
    content.push({
      text: this._printData?.details?.invoiceSectionHeader,
      style: 'sectionHeader'
    });
    this.docDefinition.content = content;
  }

  private defineInvoiceDetails() {
    const invoiceDetails = [
      {
        text: 'Particulars',
        style: 'sectionHeader'
      },
      {
        layout: 'lightHorizontalLines',
        table: {
          headerRows: 1,
          widths: this._printData.detailsWidth,
          body: this.getTableBody()
        }
      }
    ];
    invoiceDetails.forEach(data => {
      this.docDefinition.content.push(data);
    });
  }
  private setHappyString() {
    const additionalDetail = [
      {
        text: 'Hope you feel better soon',
        fontSize: this.defaultFontSize
      }
    ];
    additionalDetail.forEach(data => {
      this.docDefinition.content.push(data);
    });
  }

  private getHeaderColumns() {
    const headerRows = [];
    this._printData.headerRows.forEach(element => {
      headerRows.push({ text: element.content, fontSize: this.defaultFontSize });
    });
    return headerRows;
  }
  private getDetailRows() {
    const rows = [];
    this._printData.rows.forEach(rowItem => {
      const columnData = [];
      rowItem.columns.forEach(column => {
        columnData.push({ text: column?.content, fontSize: this.defaultFontSize });
      });
      rows.push(columnData);
    });
    return rows;
  }
  private getTableBody() {
    const headerColumns = this.getHeaderColumns();
    const detailRows = this.getDetailRows();
    let body = [headerColumns];
    if (detailRows?.length > 0) {
      detailRows.forEach(row => {
        body.push(row);
      });
    }

    if (this._printData?.details.addTotalRow) {
      const totalColSpan = headerColumns.length - 1;
      const totalRow = [{ text: 'Total', bold: true, colSpan: totalColSpan, fontSize: this.defaultFontSize }];
      for (let index = 0; index < totalColSpan - 1; index++) {
        const obj = { text: '', bold: false, colSpan: 0, fontSize: this.defaultFontSize };
        totalRow.push(obj);
      }
      const totalValue = {
        text: this._printData?.details?.invoiceTotal.toFixed(2),
        bold: true,
        colSpan: 0,
        fontSize: this.defaultFontSize
      };
      totalRow.push(totalValue);
      body.push(totalRow);
    }
    return body;
  }
  private setDocumentWaterMark() {
    if (this._printData?.watermark) {
      this.docDefinition.watermark.text = this._printData?.watermark;
    }
  }
}
