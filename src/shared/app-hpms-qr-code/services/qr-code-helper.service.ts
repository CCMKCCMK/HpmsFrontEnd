import { Injectable } from '@angular/core';
import { environment } from '@environments/environment';
import { QrCodeConfig } from 'app-hpms/constants/App.Enums';
//import jsPDF from 'jspdf';
import * as kjua from 'kjua-svg';

@Injectable({ providedIn: 'root' })
export class QrCodeHelperService {
  /**
   * PDF
   */
  private columnsPerPage = 3;
  private rowsPerPage = 8;
  private pageWidth = 210;
  private pageHeight = 297;
  // Avery 3490
  private cellWidth = 36;
  private cellHeight = 36;
  private borderTopBottom = (this.pageHeight - this.rowsPerPage * this.cellHeight) / 2;

  downloadQrCode(qrCodeContent: any, size = 900) {
    const qrCodeConfig = kjua({
      render: 'canvas',
      crisp: true,
      minVersion: 1,
      ecLevel: 'Q',
      size: size,
      ratio: undefined,
      fill: '#333',
      back: '#fff',
      text: qrCodeContent,
      rounded: 10,
      quiet: 2,
      mode: 'plain'
    });
    // this.generatePDF(qrCodeConfig);
  }

  // private generatePDF(barcodeData, document = new jsPDF(), colPos = 0, rowPos = 0) {
  //   const x = this.pageWidth / this.columnsPerPage / 2 - this.cellWidth / 2 + colPos * (this.pageWidth / this.columnsPerPage);
  //   const y = this.borderTopBottom + rowPos * this.cellHeight + 1;
  //   document.addImage(barcodeData, 'JPG', x, y, this.cellWidth - 2, this.cellHeight - 2);
  //   colPos++;
  //   if (colPos >= this.columnsPerPage) {
  //     colPos = 0;
  //     rowPos++;
  //   }
  //   document.save(QrCodeConfig.qrCodeFileName);
  // }
}
