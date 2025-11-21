import { Injectable } from '@angular/core';
import { PrintAction } from '@reusables/printables/constants/print-action';
import { HpmsInvoicePrintingService } from '@reusables/printables/hpms-invoice-printing.service';
import { PrintColumn } from '@reusables/printables/models/print-column.model';
import { PrintData } from '@reusables/printables/models/print-data.model';
import { PrintDetailAdditionalRows } from '@reusables/printables/models/print-detail-additional-rows.model';
import { PrintDetail } from '@reusables/printables/models/print-detail.model';
import { PrintRow } from '@reusables/printables/models/print-row.model';
import { DateFieldHelperService } from '@shared/services/date-field-helper.service';
import { PharmacyManagementService } from 'app-hpms/app-admin/pharmacy-management/services/pharmacy-management.service';
import { POPaymentPrint } from '../model/po-payment-print.model';

@Injectable()
export class PoPaymentPrintHelperService {
  private printData: PrintData = <PrintData>{ detailsWidth: ['*', 'auto', 'auto', 'auto', 'auto'] };
  private action: PrintAction;
  private pOPaymentPrint: POPaymentPrint;
  constructor(
    private hpmsInvoicePrintingService: HpmsInvoicePrintingService,
    private pharmacyManagementService: PharmacyManagementService,
    private dateFieldHelperService: DateFieldHelperService
  ) {}
  print(pOPaymentPrint: POPaymentPrint, action: PrintAction) {
    this.pOPaymentPrint = pOPaymentPrint;
    this.action = action;
    this.loadHeaderAndPrint();
  }
  private loadHeaderAndPrint() {
    this.pharmacyManagementService.getAll().subscribe(data => {
      const header = data[0];
      this.printData.header = {};
      this.printData.header.title = header?.name;
      this.printData.watermark = header?.name;
      this.printData.header.address = header?.address;
      this.printData.header.contact = header?.phone;
      this.printData.header.email = header?.email;
      this.printData.header.gst = 'GST # :' + header?.gst;
      this.mapToPrinterModel();
    });
  }
  private mapToPrinterModel() {
    this.mapHeaderRows();
    this.mapDetailRows();
    this.mapDetails();
    this.printData.removeHappyString = true;
    this.hpmsInvoicePrintingService.defineDocument(this.printData);
    this.hpmsInvoicePrintingService.print(
      this.action,
      `po_payment_invoice_${this.pOPaymentPrint?.purchaseOrderMaster.orderid}_${this.pOPaymentPrint?.vendorDetails.vendorid}.pdf`
    );
  }
  private mapHeaderRows() {
    const headerRows: PrintColumn[] = [
      { content: 'Order Date' },
      { content: '' },
      { content: 'Price' },
      { content: '' },
      { content: 'Payment Notes' }
    ];
    this.printData.headerRows = headerRows;
  }
  private mapDetailRows() {
    const detailRows: PrintRow[] = [];
    this.pOPaymentPrint.purchaseOrderPayments.forEach(detail => {
      const columns: PrintColumn[] = [
        {
          content: this.dateFieldHelperService.formatDateValue(detail?.paymentDate)
        },
        { content: '' },
        {
          content: detail?.paidAmount.toFixed(2)
        },
        { content: '' },
        {
          content: detail?.description
        }
      ];
      detailRows.push({ columns: columns });
    });
    this.printData.rows = detailRows;
  }
  private mapDetails() {
    const details: PrintDetail = <PrintDetail>{};
    details.addTotalRow = true;
    details.invoiceSectionHeader = 'Purchase Payment Invoice Details';
    details.qrContent = `${this.pOPaymentPrint?.vendorDetails?.vendorid}-${this.pOPaymentPrint?.vendorDetails?.vendorname}`;
    details.invoiceTotal = this.pOPaymentPrint?.purchaseOrderMaster?.grandTotal;
    this.printData.details = details;
    const detailColumn1 = [
      { text: 'Order # :', width: '*', bold: true, alignment: 'left' },
      {
        text: this.pOPaymentPrint?.purchaseOrderMaster.orderid,
        width: '*',
        alignment: 'left'
      },
      { text: 'Vendor Name :', width: '*', bold: true, alignment: 'left' },
      { text: this.pOPaymentPrint?.vendorDetails?.vendorname, width: '*', alignment: 'left' }
    ];
    const detailColumn2 = [
      { text: 'Contact :', width: '*', bold: true, alignment: 'left' },
      { text: this.pOPaymentPrint?.vendorDetails?.vendorphone, width: '*', alignment: 'left' },
      { text: 'Order Date :', width: '*', bold: true, alignment: 'left' },
      {
        text: this.dateFieldHelperService.formatDateValue(this.pOPaymentPrint?.purchaseOrderMaster.orderdate),
        width: '*',
        alignment: 'left'
      }
    ];
    const printDetailAdditionalRows: PrintDetailAdditionalRows[] = [{ columns: detailColumn1 }, { columns: detailColumn2 }];
    this.printData.details.printDetailAdditionalRows = printDetailAdditionalRows;
  }
}
