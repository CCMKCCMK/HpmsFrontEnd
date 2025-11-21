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
import { LabManagementService } from 'app-hpms/app-admin/laboratory-management/services/laboratory-management.service';
import { map, tap } from 'rxjs/operators';
import { LaboratoryBilling } from '../model/laboratory-billing';
import { AppCustomSettingsService } from 'app-hpms/commons/services/app-custom-settings.service';

@Injectable({ providedIn: 'root' })
export class LaboratoryBillPrintHelperService {
  private printData: PrintData = <PrintData>{
    detailsWidth: ['*', 'auto', 'auto']
  };
  private action: PrintAction;
  private data: LaboratoryBilling;
  constructor(
    private hpmsInvoicePrintingService: HpmsInvoicePrintingService,
    private labManagementService: LabManagementService,
    private dateFieldHelperService: DateFieldHelperService,
    private appCustomSettingsService: AppCustomSettingsService
  ) {}
  print(data: LaboratoryBilling, action: PrintAction) {
    this.data = data;
    this.action = action;
    this.loadHeaderAndPrint();
  }

  getThermalPrint(data: LaboratoryBilling) {
    this.data = data;
    const thermalPrintData: ThermalPrintData = <ThermalPrintData>{
      header: <ThermalPrintHeader>{},
      footer: <ThermalPrintFooter>{},
      thermalPrintBody: <ThermalPrintBody>{}
    };
    return this.labManagementService.getAll().pipe(
      tap(data => {
        const header = data[0];
        thermalPrintData.header.title = header?.labName;
        thermalPrintData.header.address = header?.labAddress;
        thermalPrintData.header.phone = header?.phone;
        thermalPrintData.header.email = header?.email;
        thermalPrintData.thermalPrintBody.isTable = true;
        thermalPrintData.thermalPrintBody.columnHeaders = [
          { name: 'Name', alignment: 'left' },
          { name: '₹', alignment: 'right' }
        ];
        const rows = [];
        let total = 0.0;
        this.data.laboratoryBillingDetails.forEach(billDetail => {
          const columns = [billDetail.testName, billDetail?.itemCost.toFixed(2)];
          total += billDetail?.itemCost;
          rows.push(columns);
        });
        rows.push(['Sub Total', total.toFixed(2)]);
        thermalPrintData.thermalPrintBody.rows = rows;
      }),
      map(() => {
        return thermalPrintData;
      })
    );
  }
  private loadHeaderAndPrint() {
    this.labManagementService.getAll().subscribe(data => {
      const header = data[0];
      this.printData.header = {};
      this.printData.watermark = header?.labName;
      this.printData.header.title = header?.labName;
      this.printData.header.address = header?.labAddress;
      this.printData.header.contact = header?.phone;
      this.printData.header.email = header?.email;
      this.mapToPrinterModel();
    });
  }
  private mapToPrinterModel() {
    this.mapHeaderRows();
    this.mapDetailRows();
    this.mapDetails();
    this.hpmsInvoicePrintingService.defineDocument(this.printData);
    this.hpmsInvoicePrintingService.print(this.action, `lab_invoice_${this.data?.billId}_${this.data?.billName}.pdf`);
  }
  private mapHeaderRows() {
    const headerRows: PrintColumn[] = [{ content: 'Test Name' }, { content: 'Price' }, { content: 'Tax' }];
    this.printData.headerRows = headerRows;
  }
  private mapDetailRows() {
    const detailRows: PrintRow[] = [];
    this.data.laboratoryBillingDetails.forEach(billDetail => {
      const columns: PrintColumn[] = [
        {
          content: billDetail?.testName
        },
        {
          content: billDetail?.itemCost.toFixed(2)
        },
        {
          content: billDetail?.taxValue ? billDetail?.taxValue : 'N/A'
        }
      ];
      detailRows.push({ columns: columns });
    });
    this.printData.rows = detailRows;
  }
  private mapDetails() {
    const details: PrintDetail = <PrintDetail>{};
    details.invoiceSectionHeader = 'Invoice Details';
    details.qrContent = `${this.data?.billId}-${this.data?.billName}`;
    details.addTotalRow = true;
    details.invoiceTotal = this.data?.billAmount;
    this.printData.details = details;
    const detailColumn1 = [
      { text: 'Bill # :', width: '*', bold: true, alignment: 'left' },
      { text: this.appCustomSettingsService?.settings?.labBillPrefix + this.data?.billId.toString(), width: '*', alignment: 'left' },
      { text: 'Name :', width: '*', bold: true, alignment: 'left' },
      { text: this.data?.billName, width: '*', alignment: 'left' }
    ];
    const detailColumn2 = [
      { text: 'Contact :', width: '*', bold: true, alignment: 'left' },
      { text: this.data?.contact, width: '*', alignment: 'left' },
      { text: 'Date :', width: '*', bold: true, alignment: 'left' },
      { text: this.dateFieldHelperService.formatDateValue(this.data?.billDate), width: '*', alignment: 'left' }
    ];
    const printDetailAdditionalRows: PrintDetailAdditionalRows[] = [{ columns: detailColumn1 }, { columns: detailColumn2 }];
    this.printData.details.printDetailAdditionalRows = printDetailAdditionalRows;
  }
}
