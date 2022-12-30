import { Injectable } from '@angular/core';
import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
import { PrintAction } from './constants/print-action';
import { PrintingCard } from './models/print-card-model';
pdfMake.vfs = pdfFonts.pdfMake.vfs;
@Injectable({ providedIn: 'root' })
export class HpmsCardPrintingService {
  printMultipleCards(printingCards: PrintingCard[], printAction: PrintAction, fileName?: string) {
    let chunkedPdf = this.sliceIntoChunks(printingCards, 2);
    let contentRow = [];
    for (let rowIndex = 0; rowIndex < chunkedPdf?.length; rowIndex++) {
      const columnsFromRow = chunkedPdf[rowIndex];
      const documentColumns = this.preparePdfDocumentColumn(columnsFromRow);
      const doctCurrentRow = [];
      doctCurrentRow.push({
        alignment: 'justify',
        //Columns Array
        columns: documentColumns
      });

      contentRow.push(doctCurrentRow);
    }
    const pdfDocument = {
      content: contentRow,
      styles: {
        header: {
          fontSize: 14,
          bold: true,
          margin: [0, 0, 0, 10]
        },
        tableQrCard: {
          margin: [0, 15, 0, 15]
        },
        titleWeight: {
          bold: true
        }
      }
    };

    if (printAction === PrintAction.download) {
      pdfMake.createPdf(pdfDocument).download(fileName);
      return;
    }
    if (printAction === PrintAction.print) {
      pdfMake.createPdf(pdfDocument).print();
      return;
    }
    pdfMake.createPdf(pdfDocument).open();
  }
  private preparePdfDocumentColumn(columnDataArray: any[]) {
    let pdfDocColumn = [];
    columnDataArray.forEach(printingCard => {
      const rightPanelArray = [];
      if (printingCard?.logo) {
        rightPanelArray.push({ image: printingCard?.logo, alignment: 'center', fit: [75, 75] });
      }
      if (printingCard?.header) {
        rightPanelArray.push({ text: printingCard?.header, fontSize: 14 });
      }
      if (printingCard?.title) {
        rightPanelArray.push({ text: printingCard?.title, fontSize: 10 });
      }
      if (printingCard?.phone) {
        rightPanelArray.push({ text: printingCard?.phone, fontSize: 10 });
      }
      if (printingCard?.email) {
        rightPanelArray.push({ text: printingCard?.email, fontSize: 10 });
      }
      if (printingCard?.website) {
        rightPanelArray.push({ text: printingCard?.website, fontSize: 10 });
      }
      if (printingCard?.footer) {
        rightPanelArray.push({ text: printingCard?.footer, italics: true, fontSize: 8 });
      }
      const columnData = {
        style: 'tableQrCard',
        table: {
          widths: [150, 100],
          body: [
            [
              { qr: printingCard?.qrContent, fit: '155', version: 3 },
              //Right Panel Text Array
              rightPanelArray
            ],
            [{ text: printingCard?.name, style: 'header', alignment: 'center', colSpan: 2 }]
          ]
        },
        layout: {
          fillColor: function (rowIndex, node, columnIndex) {
            return rowIndex % 2 === 0 ? '#CCCC' : null;
          },
          hLineWidth: function (i, node) {
            return i === 0 || i === node.table.body.length ? 1 : 0;
          },
          vLineWidth: function (i, node) {
            return i === 0 || i === node.table.widths.length ? 1 : 0;
          },
          hLineColor: function (i, node) {
            return i === 0 || i === node.table.body.length ? 'black' : 'gray';
          },
          vLineColor: function (i, node) {
            return i === 0 || i === node.table.widths.length ? 'black' : 'gray';
          }
          // paddingLeft: function (i, node) {
          //   return 4;
          // },
          // paddingRight: function (i, node) {
          //   return 4;
          // },
          // paddingTop: function (i, node) {
          //   return 2;
          // },
          // paddingBottom: function (i, node) {
          //   return 2;
          // }
        }
      };
      pdfDocColumn.push(columnData);
    });
    return pdfDocColumn;
  }

  private sliceIntoChunks(pdfArrayData, chunkSize) {
    const res = [];
    for (let i = 0; i < pdfArrayData.length; i += chunkSize) {
      const chunk = pdfArrayData.slice(i, i + chunkSize);
      res.push(chunk);
    }
    return res;
  }
}
