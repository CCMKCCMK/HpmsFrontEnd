import { Injectable } from '@angular/core';
import { PrintAction } from '@reusables/printables/constants/print-action';
import { HpmsInvoicePrintingService } from '@reusables/printables/hpms-invoice-printing.service';
import { PrintColumn } from '@reusables/printables/models/print-column.model';
import { PrintData } from '@reusables/printables/models/print-data.model';
import { PrintDetailAdditionalRows } from '@reusables/printables/models/print-detail-additional-rows.model';
import { PrintDetail } from '@reusables/printables/models/print-detail.model';
import { PrintRow } from '@reusables/printables/models/print-row.model';
import { ThermalPrintBody } from '@reusables/thermal-printing/model/thermal-print-body.model';
import { ThermalPrintData } from '@reusables/thermal-printing/model/thermal-print-data.model';
import { ThermalPrintFooter } from '@reusables/thermal-printing/model/thermal-print-footer.model';
import { ThermalPrintHeader } from '@reusables/thermal-printing/model/thermal-print-header.model';
import { DateFieldHelperService } from '@shared/services/date-field-helper.service';
import { PharmacyManagementService } from 'app-hpms/app-admin/pharmacy-management/services/pharmacy-management.service';
import { tap, map } from 'rxjs/operators';
import { MedicalBilling } from '../model/medical-billing';
import { AppCustomSettingsService } from 'app-hpms/commons/services/app-custom-settings.service';
import { ThermalPrintBillDetails } from '@reusables/thermal-printing/model/thermal-print-line';
import { HpmsDotMatrixPrintingService } from '@reusables/printables/hpms-dot-matrix-printing.service';

@Injectable({ providedIn: 'root' })
export class MedicalBillPrintHelperService {
  private printData: PrintData = <PrintData>{ detailsWidth: ['*', 'auto', 'auto', 'auto', 'auto'] };
  private action: PrintAction;
  private data: MedicalBilling;
  constructor(
    private hpmsDotMatrixPrintingService: HpmsDotMatrixPrintingService,
    private hpmsInvoicePrintingService: HpmsInvoicePrintingService,
    private pharmacyManagementService: PharmacyManagementService,
    private dateFieldHelperService: DateFieldHelperService,
    private appCustomSettingsService: AppCustomSettingsService
  ) {}
  getThermalPrint(data: MedicalBilling) {
    this.data = data;
    const thermalPrintData: ThermalPrintData = <ThermalPrintData>{
      header: <ThermalPrintHeader>{},
      footer: <ThermalPrintFooter>{},
      thermalPrintBillDetails: <ThermalPrintBillDetails>{},
      thermalPrintBody: <ThermalPrintBody>{}
    };
    return this.pharmacyManagementService.getAll().pipe(
      tap(data => {
        const header = data[0];
        thermalPrintData.header.title = header?.name;
        thermalPrintData.header.address = header?.address;
        thermalPrintData.header.phone = header?.phone;
        thermalPrintData.header.email = header?.email;
        thermalPrintData.header.gst = header?.gst;
        thermalPrintData.thermalPrintBody.isTable = true;
        thermalPrintData.thermalPrintBody.columnHeaders = [
          { name: 'Name', alignment: 'left' },
          { name: 'Q.', alignment: 'right' },
          { name: '₹', alignment: 'right' }
        ];
        const rows = [];
        this.data.medicalBillingDetails.forEach(billDetail => {
          const itemConst = billDetail?.itemCost + (billDetail?.taxAmount || 0);
          const columns = [billDetail.drugName, billDetail?.quantity.toString(), itemConst.toFixed(2)];
          rows.push(columns);
        });
        rows.push(['Sub Total', '', this.data?.billAmount.toFixed(2)]);
        thermalPrintData.thermalPrintBody.rows = rows;
        thermalPrintData.thermalPrintBillDetails.billDate = this.billDate;
        thermalPrintData.thermalPrintBillDetails.billId = this.billNo;
        thermalPrintData.thermalPrintBillDetails.name = this.data?.billName;
        thermalPrintData.thermalPrintBillDetails.contact = this.data.contact;
        thermalPrintData.thermalPrintBillDetails.billAmount = this.data?.billAmount;
      }),
      map(() => {
        return thermalPrintData;
      })
    );
  }
  print(data: MedicalBilling, action: PrintAction) {
    this.data = data;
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
      this.mapToPrinterModel(false);
    });
  }
  private mapToPrinterModel(useDotMatrix: boolean) {
    this.mapHeaderRows();
    this.mapDetailRows();
    this.mapDetails();
    if (useDotMatrix) {
    // Process unified PrintData structural model into text commands
      this.hpmsDotMatrixPrintingService.defineDocument(this.printData);
      this.hpmsDotMatrixPrintingService.print(this.action, 'Epson-LQ-310');
      // Just change the name to your local TVS printer driver string
      //this.hpmsDotMatrixPrintingService.print(this.action, 'TVS MSP 240 Star');
      // Just change the name to your local TVS printer driver string
      // this.hpmsDotMatrixPrintingService.print(this.action, 'TVS MSP 240 Star');
    } else {
      // Default fallback to standard original pdfmake pipeline
      this.hpmsInvoicePrintingService.defineDocument(this.printData);
      this.hpmsInvoicePrintingService.print(this.action, `medical_invoice_${this.data?.billId}_${this.data?.billName}.pdf`);
    }
  }
  private mapHeaderRows() {
    const headerRows: PrintColumn[] = [
      { content: 'Item Name' },
      { content: 'Batch#' },
      { content: 'Quantity' },
      { content: '' },
      { content: 'Price' }
    ];
    this.printData.headerRows = headerRows;
  }
  private mapDetailRows() {
    const detailRows: PrintRow[] = [];
    this.data.medicalBillingDetails.forEach(billDetail => {
      const columns: PrintColumn[] = [
        {
          content: billDetail?.drugName
        },
        {
          content: billDetail?.batchNo ? billDetail?.batchNo : 'N/A'
        },
        {
          content: billDetail?.quantity.toString()
        },
        {
          content: ''
        },
        {
          content: billDetail?.totalAmount.toFixed(2)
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
    details.qrContent = `${this.data?.billId}-${this.data?.billName}`;
    details.invoiceTotal = this.data?.billAmount;
    this.printData.details = details;
    const detailColumn1 = [
      { text: 'Bill # :', width: '*', bold: true, alignment: 'left' },
      { text: this.billNo, width: '*', alignment: 'left' },
      { text: 'Name :', width: '*', bold: true, alignment: 'left' },
      { text: this.data?.billName, width: '*', alignment: 'left' }
    ];
    const detailColumn2 = [
      { text: 'Contact :', width: '*', bold: true, alignment: 'left' },
      { text: this.data?.contact, width: '*', alignment: 'left' },
      { text: 'Date :', width: '*', bold: true, alignment: 'left' },
      { text: this.billDate, width: '*', alignment: 'left' }
    ];
    const printDetailAdditionalRows: PrintDetailAdditionalRows[] = [{ columns: detailColumn1 }, { columns: detailColumn2 }];
    this.printData.details.printDetailAdditionalRows = printDetailAdditionalRows;
  }
  private get billNo() {
    return this.appCustomSettingsService.settings?.medicalBillPrefix + this.data?.billId.toString();
  }
  private get billDate() {
    return this.dateFieldHelperService.formatDateValue(this.data?.billDate);
  }
}
