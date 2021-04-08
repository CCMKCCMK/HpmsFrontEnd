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
    this.setDocumentWaterMark();
    this.setDocumentStyle();
    this.defineDocumentHeader();
    this.setDocumentDetail();
    this.defineInvoiceDetails();
    this.setQrCode();
    this.setFooter();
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
  setDocumentStyle() {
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
  private setDocumentDetail() {
    const detail = {
      columns: [
        [
          {
            text: this._printData.details?.name,
            bold: true
          },
          { text: this._printData?.details?.contact }
        ],
        [
          {
            text: `Date: ${this._printData?.details?.date}`,
            alignment: 'right'
          },
          {
            text: `${this._printData?.details?.invoiceLabel} : ${this._printData?.details?.invoiceNo}`,
            alignment: 'right'
          }
        ]
      ]
    };
    this.docDefinition.content.push(detail);
    this.addAdditionalDetailRows();
  }
  private setFooter() {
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

  private addAdditionalDetailRows() {
    if (this._printData && this._printData?.details?.printDetailAdditionalRows) {
      this._printData?.details?.printDetailAdditionalRows.forEach(row => {
        const newColumns = [];
        row.columns.forEach(column => {
          newColumns.push(column);
        });
        if (newColumns.length > 0) {
          this.docDefinition.content.push({
            columns: newColumns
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

  private defineInvoiceDetails() {
    const invoiceDetails = [
      {
        text: 'Particulars',
        style: 'sectionHeader'
      },
      {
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
  private setQrCode() {
    const qrContent = `${this._printData?.details?.name} -${this._printData?.details?.invoiceNo}`;
    const additionalDetail = [
      {
        text: 'Hope you feel better soon',
        style: 'sectionHeader'
      },
      {
        columns: [[{ qr: qrContent, fit: '120', margin: [0, 10, 0, 10] }]]
      }
    ];
    additionalDetail.forEach(data => {
      this.docDefinition.content.push(data);
    });
  }

  private getHeaderColumns() {
    const headerRows = [];
    this._printData.headerRows.forEach(element => {
      headerRows.push(element.content);
    });
    return headerRows;
  }
  private getDetailRows() {
    const rows = [];
    this._printData.rows.forEach(rowItem => {
      const columnData = [];
      rowItem.columns.forEach(column => {
        columnData.push(column?.content);
      });
      rows.push(columnData);
    });
    return rows;
  }
  private getTableBody() {
    const headerColumns = this.getHeaderColumns();
    const detailRows = this.getDetailRows();
    let body = [headerColumns];
    detailRows.forEach(row => {
      body.push(row);
    });
    if (this._printData?.details.addTotalRow) {
      const totalColSpan = headerColumns.length - 1;
      const totalRow = [{ text: 'Total', bold: true, colSpan: totalColSpan }];
      for (let index = 0; index < totalColSpan - 1; index++) {
        const obj = { text: '', bold: false, colSpan: 0 };
        totalRow.push(obj);
      }
      totalRow.push({ text: this._printData?.details?.invoiceTotal.toFixed(2), bold: true, colSpan: 0 });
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
