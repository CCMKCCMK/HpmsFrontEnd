import { Injectable } from '@angular/core';
import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
import { PrintAction } from './constants/print-action';
import { PrintingCard } from './models/print-card-model';
pdfMake.vfs = pdfFonts.pdfMake.vfs;
@Injectable({ providedIn: 'root' })
export class HpmsCardPrintingService {
  printSingleCardDetails(printingCard: PrintingCard, printAction: PrintAction, fileName?: string) {
    const getCardBody = this.getCardBody(printingCard);
    let cardInfo = {
      content: [
        printingCard?.header,
        {
          table: {
            body: getCardBody
          },
          layout: {
            defaultBorder: false
          }
        },
        printingCard?.footer
      ],
      styles: {
        subheader: {
          fontSize: 16,
          bold: true,
          margin: [0, 10, 0, 5]
        },
        qrStyle: {
          margin: [50, 15, 0, 5]
        },
        tableExample: { fontSize: 16, bold: true }
      },
      defaultStyle: {
        alignment: 'left'
      }
    };
    if (printAction === PrintAction.download) {
      pdfMake.createPdf(cardInfo).download(fileName);
      return;
    }
    if (printAction === PrintAction.print) {
      pdfMake.createPdf(cardInfo).print();
      return;
    }
    pdfMake.createPdf(cardInfo).open();
  }

  printMultipleCards(printingCards: PrintingCard[], printAction: PrintAction, fileName?: string) {
    const cardBodyDetails = this.getCarBodyDetails(printingCards);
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
      ],
      styles: {
        subheader: {
          fontSize: 16,
          bold: true,
          margin: [0, 10, 0, 5]
        }
      }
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
  private getCardBody(printingCard: PrintingCard) {
    let cardBody = [];
    if (!printingCard?.useQr) {
      cardBody.push([
        '',
        {
          rowSpan: 8,
          colSpan: 3,
          border: [true, true, true, true],
          fillColor: '#cccccc',
          image: printingCard.imageData,
          width: 300
        },
        '',
        ''
      ]);
    }
    if (printingCard?.useQr) {
      cardBody.push([
        '',
        {
          rowSpan: 8,
          colSpan: 3,
          qr: printingCard?.qrContent,
          foreground: 'green',
          background: 'yellow',
          style: 'qrStyle',
          fit: '125'
        },
        '',
        ''
      ]);
    }
    if (printingCard?.logo) {
      cardBody.push([{ image: printingCard?.logo, fit: [100, 100] }]);
    }
    if (printingCard?.header) {
      cardBody.push([{ text: printingCard?.header, bold: true, fontSize: 20, margin: [0, 10, 0, 5] }]);
    }
    if (printingCard?.subHeader) {
      cardBody.push([{ text: printingCard?.subHeader, bold: true, italics: true, fontSize: 16, margin: [0, 10, 0, 5] }]);
    }
    if (printingCard?.name) {
      cardBody.push([{ text: printingCard?.name, fontSize: 14, margin: [0, 10, 0, 5] }]);
    }
    if (printingCard?.title) {
      cardBody.push([{ text: printingCard?.name, italics: true, fontSize: 14, margin: [0, 10, 0, 5] }]);
    }
    if (printingCard?.phone) {
      cardBody.push([{ text: printingCard?.phone, fontSize: 14, margin: [0, 10, 0, 5] }]);
    }
    if (printingCard?.email) {
      cardBody.push([{ text: printingCard?.email, fontSize: 14, margin: [0, 10, 0, 5] }]);
    }
    if (printingCard?.website) {
      cardBody.push([{ text: printingCard?.website, fontSize: 14, margin: [0, 10, 0, 5] }]);
    }
  }
  public getCarBodyDetails(printingCards: PrintingCard[]) {
    let cardBodyArray = [];
    printingCards.forEach(printingCard => {
      let leftSection = [];
      let rightSection = [];
      if (printingCard?.logo) {
        leftSection.push({ image: printingCard?.logo, fit: [100, 100] });
      }
      if (printingCard?.header) {
        leftSection.push({ text: printingCard?.header, fontSize: 20, margin: [0, 10, 0, 5] });
      }
      if (printingCard?.subHeader) {
        leftSection.push({ text: printingCard?.subHeader, italics: true, bold: true, fontSize: 16, margin: [0, 10, 0, 5] });
      }
      if (printingCard?.name) {
        leftSection.push({ text: printingCard?.name, fontSize: 14, margin: [0, 10, 0, 5] });
      }
      if (printingCard?.title) {
        leftSection.push({ text: printingCard?.title, fontSize: 14, margin: [0, 10, 0, 5] });
      }
      if (printingCard?.phone) {
        leftSection.push({ text: printingCard?.phone, fontSize: 14, margin: [0, 10, 0, 5] });
      }
      if (printingCard?.email) {
        leftSection.push({ text: printingCard?.email, fontSize: 14, margin: [0, 10, 0, 5] });
      }
      if (printingCard?.website) {
        leftSection.push({ text: printingCard?.website, fontSize: 14, margin: [0, 10, 0, 5] });
      }
      if (printingCard?.footer) {
        leftSection.push({ text: printingCard?.footer, italics: true, fontSize: 10, margin: [0, 8, 0, 5] });
      }
      if (printingCard?.useQr) {
        rightSection.push({
          qr: printingCard?.qrContent,
          foreground: 'green',
          background: 'yellow',
          fit: '250'
        });
      }

      cardBodyArray.push([leftSection, rightSection]);
    });
    return cardBodyArray;
  }
}
