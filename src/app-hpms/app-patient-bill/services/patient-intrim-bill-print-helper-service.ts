import { Injectable } from '@angular/core';
import { PrintAction } from '@reusables/printables/constants/print-action';
import { HpmsInvoicePrintingService } from '@reusables/printables/hpms-invoice-printing.service';
import { PrintColumn } from '@reusables/printables/models/print-column.model';
import { PrintData } from '@reusables/printables/models/print-data.model';
import { PrintDetailAdditionalRows } from '@reusables/printables/models/print-detail-additional-rows.model';
import { PrintDetail } from '@reusables/printables/models/print-detail.model';
import { PrintRow } from '@reusables/printables/models/print-row.model';
import { DateFieldHelperService } from '@shared/services/date-field-helper.service';
import { HospitalManagementService } from 'app-hpms/app-admin/hospital-management/service/hospital-management.service';
import { PatientBillPrintModel } from '../model/patient-bill-print-model';

@Injectable({ providedIn: 'root' })
export class PatientIntrimBillPrintService {
  private printData: PrintData = <PrintData>{
    detailsWidth: ['*', 'auto', 'auto', 'auto']
  };
  private action: PrintAction;
  private billData: PatientBillPrintModel;
  constructor(
    private hpmsInvoicePrintingService: HpmsInvoicePrintingService,
    private hospitalManagementService: HospitalManagementService,
    private dateFieldHelperService: DateFieldHelperService
  ) {}
  print(billData: PatientBillPrintModel, action: PrintAction) {
    this.billData = billData;
    this.action = action;
    this.loadHeaderAndPrint();
  }
  private loadHeaderAndPrint() {
    this.hospitalManagementService.get(0).subscribe(header => {
      this.printData.header = {};
      this.printData.header.title = header?.hospitalName;
      this.printData.watermark = header?.hospitalName;
      this.printData.header.address = header?.hospitalAddress;
      this.printData.header.contact = header?.contact;
      this.printData.header.email = header?.emailId;
      this.printData.header.logo = header?.imageUrl;
      this.printData.header.headerNote = header?.certification;
      this.printData.header.gst = 'GST # : ' + header?.gst;
      this.mapToPrinterModel();
    });
  }
  private mapToPrinterModel() {
    this.mapHeaderRows();
    this.mapDetailRows();
    this.mapDetails();
    this.hpmsInvoicePrintingService.defineDocument(this.printData);
    this.hpmsInvoicePrintingService.print(this.action, `intrim_bill_${this.billData?.bookingId}_${this.billData?.patientName}.pdf`);
  }
  private mapHeaderRows() {
    const headerRows: PrintColumn[] = [{ content: 'Item Name' }, { content: 'Quantity' }, { content: 'Price' }, { content: 'Amount' }];
    this.printData.headerRows = headerRows;
  }
  private mapDetailRows() {
    const detailRows: PrintRow[] = [];
    this.billData?.data?.forEach(billDetail => {
      const columns: PrintColumn[] = [
        {
          content: billDetail?.entitytype
        },
        {
          content: billDetail?.quantity.toString()
        },
        {
          content: billDetail?.price.toString()
        },
        {
          content: billDetail?.amount.toString()
        }
      ];
      detailRows.push({ columns: columns });
    });
    this.printData.rows = detailRows;
  }
  private mapDetails() {
    const details: PrintDetail = <PrintDetail>{};
    details.addTotalRow = true;
    details.invoiceSectionHeader = 'Invoice Details';
    details.qrContent = `${this.billData?.patientId}-${this.billData?.patientName}`;
    details.invoiceTotal = this.billData?.billTotal;
    this.printData.details = details;
    const detailColumn1 = [
      { text: 'Bill # :', width: '*', bold: true, alignment: 'left' },
      { text: 'PITRBIV' + this.billData?.bookingId.toString(), width: '*', alignment: 'left' },
      { text: 'Name :', width: '*', bold: true, alignment: 'left' },
      { text: this.billData?.patientName, width: '*', alignment: 'left' }
    ];
    const detailColumn2 = [
      { text: 'Contact :', width: '*', bold: true, alignment: 'left' },
      { text: this.billData?.contact, width: '*', alignment: 'left' },
      { text: 'Date :', width: '*', bold: true, alignment: 'left' },
      { text: this.dateFieldHelperService.formatDateValue(this.billData?.billDate), width: '*', alignment: 'left' }
    ];
    const printDetailAdditionalRows: PrintDetailAdditionalRows[] = [{ columns: detailColumn1 }, { columns: detailColumn2 }];
    this.printData.details.printDetailAdditionalRows = printDetailAdditionalRows;
  }
}
