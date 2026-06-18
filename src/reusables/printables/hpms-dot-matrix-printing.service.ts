import { Injectable } from '@angular/core';
import { PrintData } from './models/print-data.model';
import { PrintAction } from './constants/print-action';
import * as qz from 'qz-tray';

@Injectable({ providedIn: 'root' })
export class HpmsDotMatrixPrintingService {
  private _printData: PrintData;
  private PAGE_WIDTH = 42; // Standard 3-inch or narrow carriage width. Adjust to 80 if on continuous wide-page sheets.
  // If you are using a standard-size TVS printer (like MSP 240/250): Keep the private PAGE_WIDTH = 42;
  //  variable in the code. It balances columns safely.

  //  If you are using a compact TVS POS receipt printer (like the RP-45 Shoppe): The paper roll is slightly narrower.
  //  You might want to adjust private PAGE_WIDTH = 40; inside the HpmsDotMatrixPrintingService to make sure your right-aligned totals don't accidentally overflow to a new line.

  // ESC/P Commands
  private ESC = '\x1B';
  private INIT = '\x1B\x40';
  private BOLD_ON = '\x1B\x45';
  private BOLD_OFF = '\x1B\x46';
  private CONDENSED_ON = '\x0F';
  private CONDENSED_OFF = '\x12';
  private FORM_FEED = '\x0C'; // Cuts/Advances page perfectly

  constructor() {}

  defineDocument(data: PrintData) {
    this._printData = data;
  }

  async print(action: PrintAction, printerName: string = 'Epson-LQ-310') {
    if (action === PrintAction.download) {
      console.warn('Download action not supported for raw dot-matrix streams.');
      return;
    }

    const commands: string[] = [];

    // Initialize
    commands.push(this.INIT);

    // 1. Map Header
    if (this._printData?.header?.title) {
      commands.push(this.BOLD_ON + this.centerText(this._printData.header.title) + this.BOLD_OFF + '\n');
    }
    if (this._printData?.header?.address) {
      commands.push(this.centerText(this._printData.header.address) + '\n');
    }
    if (this._printData?.header?.contact) {
      commands.push(this.centerText(this._printData.header.contact) + '\n');
    }
    if (this._printData?.header?.gst) {
      commands.push(this.centerText(this._printData.header.gst) + '\n');
    }

    commands.push('-'.repeat(this.PAGE_WIDTH) + '\n');

    // 2. Map Additional Detail Rows (Invoice Details like Bill #, Patient Name, Date)
    if (this._printData?.details?.printDetailAdditionalRows) {
      this._printData.details.printDetailAdditionalRows.forEach(row => {
        // Safe mapping assuming standard [Label, Value, Label, Value] structures
        if (row.columns && row.columns.length >= 4) {
          const col1 = `${row.columns[0]?.text || ''}${row.columns[1]?.text || ''}`.padEnd(22);
          const col2 = `${row.columns[2]?.text || ''}${row.columns[3]?.text || ''}`.padEnd(20);
          commands.push(`${col1}${col2}\n`);
        }
      });
    }

    commands.push('='.repeat(this.PAGE_WIDTH) + '\n');

    // 3. Map Table Particulars/Headers
    if (this._printData?.headerRows) {
      // Typically: Item Name (18 chars), Batch (10 chars), Qty (6 chars), Total (8 chars)
      const hName = (this._printData.headerRows[0]?.content || 'Item').padEnd(18);
      const hBatch = (this._printData.headerRows[1]?.content || 'Batch').padEnd(10);
      const hQty = (this._printData.headerRows[2]?.content || 'Qty').padStart(6);
      const hPrice = (this._printData.headerRows[4]?.content || 'Price').padStart(8);
      commands.push(this.BOLD_ON + `${hName}${hBatch}${hQty}${hPrice}\n` + this.BOLD_OFF);
      commands.push('-'.repeat(this.PAGE_WIDTH) + '\n');
    }

    // 4. Map Rows
    if (this._printData?.rows) {
      commands.push(this.CONDENSED_ON); // Turn on compressed mode to avoid text wraps
      this._printData.rows.forEach(rowItem => {
        const columns = rowItem.columns;
        if (columns && columns.length >= 5) {
          const name = (columns[0]?.content || '').substring(0, 17).padEnd(18);
          const batch = (columns[1]?.content || '').substring(0, 9).padEnd(10);
          const qty = (columns[2]?.content || '0').padStart(6);
          const total = (columns[4]?.content || '0.00').padStart(8);
          commands.push(`${name}${batch}${qty}${total}\n`);
        }
      });
      commands.push(this.CONDENSED_OFF);
    }

    commands.push('-'.repeat(this.PAGE_WIDTH) + '\n');

    // 5. Total Row
    if (this._printData?.details?.addTotalRow) {
      const totalLabel = 'Total Amount:'.padEnd(34);
      const totalVal = (this._printData.details.invoiceTotal?.toFixed(2) || '0.00').padStart(8);
      commands.push(this.BOLD_ON + `${totalLabel}${totalVal}\n` + this.BOLD_OFF);
    }

    commands.push('='.repeat(this.PAGE_WIDTH) + '\n');

    // 6. Footer / Happy String
    if (!this._printData?.removeHappyString) {
      commands.push(this.centerText('Hope you feel better soon') + '\n');
    }
    commands.push(this.centerText('This is system generated document.') + '\n\n');

    // Form Feed Eject Command
    commands.push(this.FORM_FEED);

    // Send Raw streams out to printer bridge via QZ Tray
    try {
      if (!qz.websocket.isActive()) {
        await qz.websocket.connect();
      }
      const config = qz.configs.create(printerName);
      await qz.print(config, commands);
    } catch (error) {
      console.error('Dot Matrix Output Printing Error: ', error);
    }
  }

  private centerText(text: string): string {
    if (text.length >= this.PAGE_WIDTH) return text.substring(0, this.PAGE_WIDTH);
    const spaces = Math.floor((this.PAGE_WIDTH - text.length) / 2);
    return ' '.repeat(spaces) + text;
  }
}
