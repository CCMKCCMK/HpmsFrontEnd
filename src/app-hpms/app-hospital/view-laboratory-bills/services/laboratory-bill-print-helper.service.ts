import { Injectable } from '@angular/core';
import { PrintAction } from '@reusables/printables/constants/print-action';
import { HpmsPrintingService } from '@reusables/printables/hpms-printing.service';
import { PrintColumn } from '@reusables/printables/models/print-column.model';
import { PrintData } from '@reusables/printables/models/print-data.model';
import { PrintDetail } from '@reusables/printables/models/print-detail.model';
import { PrintRow } from '@reusables/printables/models/print-row.model';
import { FieldHelperService } from '@shared/services/field-helper.service';
import { LabManagementService } from 'app-hpms/app-admin/laboratory-management/services/laboratory-management.service';
import { LaboratoryBilling } from '../model/laboratory-billing';

@Injectable()
export class LaboratoryBillPrintHelperService {
  private printData: PrintData = <PrintData>{
    detailsWidth: ['*', 'auto', 'auto']
  };
  private action: PrintAction;
  private data: LaboratoryBilling;
  constructor(
    private hpmsPrintingService: HpmsPrintingService,
    private labManagementService: LabManagementService,
    private fieldHelperService: FieldHelperService
  ) {}
  print(data: LaboratoryBilling, action: PrintAction) {
    this.data = data;
    this.action = action;
    this.loadHeaderAndPrint();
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
    this.hpmsPrintingService.defineDocument(this.printData);
    this.hpmsPrintingService.print(this.action, `lab_invoice_${this.data?.billId}_${this.data?.billName}.pdf`);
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
    details.name = this.data?.billName;
    details.contact = this.data?.contact;
    details.invoiceSectionHeader = 'Invoice Details';
    details.invoiceLabel = 'Bill #';
    details.invoiceNo = 'LBILL' + this.data?.billId.toString();
    details.addTotalRow = true;
    details.invoiceTotal = this.data?.billAmount;
    details.date = this.fieldHelperService.formatDateValue(this.data?.billDate);
    this.printData.details = details;
  }
}
