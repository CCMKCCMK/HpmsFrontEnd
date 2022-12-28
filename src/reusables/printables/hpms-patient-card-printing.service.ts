import { Injectable } from '@angular/core';
import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
import { PrintAction } from './constants/print-action';
import { PrintingCard } from './models/print-card-model';
pdfMake.vfs = pdfFonts.pdfMake.vfs;
@Injectable({ providedIn: 'root' })
export class HpmsCardPrintingService {
  printMultipleCards(printingCards: PrintingCard[], printAction: PrintAction, fileName?: string) {
    const cardBodyDetails = this.getMultipleCarBodyDetails(printingCards);
    let cardsArray = {
      content: [
        {
          table: {
            body: [cardBodyDetails]
          },
          layout: {
            defaultBorder: false
          }
        }
      ]
    };
    if (printAction === PrintAction.download) {
      pdfMake.createPdf(cardsArray).download(fileName);
      return;
    }
    if (printAction === PrintAction.print) {
      pdfMake.createPdf(cardsArray).print();
      return;
    }
    pdfMake.createPdf(cardsArray).open();
  }
  public getMultipleCarBodyDetails(printingCards: PrintingCard[]) {
    let chunkedPdf = this.sliceIntoChunks(printingCards, 2);

    let cardRows = [],
      cardBodyArray = [];
    for (let rowIndex = 0; rowIndex < chunkedPdf?.length; rowIndex++) {
      cardBodyArray = [];
      const columnsFromRow = chunkedPdf[rowIndex];
      printingCards.forEach(printingCard => {
        let leftSection = [];
        let rightSection = [];
        if (printingCard?.logo) {
          leftSection.push({ image: printingCard?.logo, fit: [75, 75] });
        }
        if (printingCard?.header) {
          leftSection.push({ text: printingCard?.header, fontSize: 18 });
        }
        if (printingCard?.subHeader) {
          leftSection.push({ text: printingCard?.subHeader, italics: true, bold: true, fontSize: 14 });
        }
        if (printingCard?.name) {
          leftSection.push({ text: printingCard?.name, fontSize: 12 });
        }
        if (printingCard?.title) {
          leftSection.push({ text: printingCard?.title, fontSize: 12 });
        }
        if (printingCard?.phone) {
          leftSection.push({ text: printingCard?.phone, fontSize: 12 });
        }
        if (printingCard?.email) {
          leftSection.push({ text: printingCard?.email, fontSize: 12 });
        }
        if (printingCard?.website) {
          leftSection.push({ text: printingCard?.website, fontSize: 12 });
        }
        if (printingCard?.footer) {
          leftSection.push({ text: printingCard?.footer, italics: true, fontSize: 10 });
        }
        if (printingCard?.useQr) {
          rightSection.push({
            qr: printingCard?.qrContent,
            fit: '115',
            version: 3
          });
        }

        cardBodyArray.push(leftSection, rightSection);
      });
      cardRows.push(cardBodyArray);
    }

    return cardRows;
  }
  sliceIntoChunks(pdfArrayData, chunkSize) {
    const res = [];
    for (let i = 0; i < pdfArrayData.length; i += chunkSize) {
      const chunk = pdfArrayData.slice(i, i + chunkSize);
      res.push(chunk);
    }
    return res;
  }
}
