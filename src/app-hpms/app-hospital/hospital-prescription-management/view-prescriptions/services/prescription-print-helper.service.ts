import { Injectable } from '@angular/core';
import { PrintAction } from '@reusables/printables/constants/print-action';
import { HpmsPrintingService } from '@reusables/printables/hpms-printing.service';
import { PrintColumn } from '@reusables/printables/models/print-column.model';
import { PrintData } from '@reusables/printables/models/print-data.model';
import { PrintDetailAdditionalRows } from '@reusables/printables/models/print-detail-additional-rows.model';
import { PrintDetail } from '@reusables/printables/models/print-detail.model';
import { PrintRow } from '@reusables/printables/models/print-row.model';
import { FieldHelperService } from '@shared/services/field-helper.service';
import { HospitalManagementService } from 'app-hpms/app-admin/hospital-management/service/hospital-management.service';
import { DoctorsPrescription } from '../prescription/model/doctor-prescription';

@Injectable()
export class PrescriptionPrintHelperService {
  private printData: PrintData = <PrintData>{
    detailsWidth: ['*', 'auto', 'auto', 'auto']
  };
  private action: PrintAction;
  private data: DoctorsPrescription;
  constructor(
    private hpmsPrintingService: HpmsPrintingService,
    private hospitalManagementService: HospitalManagementService,
    private fieldHelperService: FieldHelperService
  ) {}
  print(data: DoctorsPrescription, action: PrintAction) {
    this.data = data;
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
      this.mapToPrinterModel();
    });
  }
  private mapToPrinterModel() {
    this.mapHeaderRows();
    this.mapDetailRows();
    this.mapDetails();
    this.hpmsPrintingService.defineDocument(this.printData);
    this.hpmsPrintingService.print(this.action, `prescription_${this.data?.patientId}_${this.data?.patientName}.pdf`);
  }
  private mapHeaderRows() {
    const headerRows: PrintColumn[] = [
      { content: 'Medicine Name' },
      { content: 'Quantity' },
      { content: 'Frequency' },
      { content: 'Instructions' }
    ];
    this.printData.headerRows = headerRows;
  }
  private mapDetailRows() {
    const detailRows: PrintRow[] = [];
    this.data.doctorsPrescriptionDetails.forEach(billDetail => {
      const columns: PrintColumn[] = [
        {
          content: billDetail?.drugName
        },
        {
          content: billDetail?.medicineCount.toString()
        },
        {
          content: billDetail?.frequency
        },
        {
          content: billDetail?.instructions
        }
      ];
      detailRows.push({ columns: columns });
    });
    this.printData.rows = detailRows;
  }
  private mapDetails() {
    const details: PrintDetail = <PrintDetail>{};
    details.invoiceSectionHeader = 'Prescription';
    details.name = `Patient Name : ${this.data?.patientName}`;
    details.contact = this.data?.patientPhone;
    details.invoiceLabel = 'Patient #';
    details.invoiceNo = 'PTID' + this.data?.patientId.toString();
    details.addTotalRow = false;
    details.date = this.fieldHelperService.formatDateValue(this.data?.createdDate);
    this.printData.details = details;
    this.mapAdditonalDetailRows();
  }
  private mapAdditonalDetailRows() {
    const printDetailAdditionalRows: PrintDetailAdditionalRows[] = [];
    printDetailAdditionalRows.push({
      columns: [
        { text: `Dr.${this.data?.doctorName}`, bold: true, alignment: 'left' },
        { text: `Consulting Fee : ${this.data?.consultingFee}`, bold: true, alignment: 'left' },
        { text: `Notes : ${this.data?.generalInstruction}`, bold: true, alignment: 'left' },
        { text: '', bold: true, alignment: 'left' }
      ]
    });
    const measurementColumn = [];
    if (this.data?.temprature) {
      measurementColumn.push({ text: `Temprature : ${this.data?.temprature}`, bold: true, alignment: 'left' });
    }
    if (this.data?.spo2) {
      measurementColumn.push({ text: `SPO2 : ${this.data?.spo2}`, bold: true, alignment: 'left' });
    }
    if (this.data?.bp) {
      measurementColumn.push({ text: `BP : ${this.data?.bp}`, bold: true, alignment: 'left' });
    }
    if (this.data?.pr) {
      measurementColumn.push({ text: `PR : ${this.data?.pr}`, bold: true, alignment: 'left' });
    }
    printDetailAdditionalRows.push({
      columns: measurementColumn
    });
    this.printData.details.printDetailAdditionalRows = printDetailAdditionalRows;
  }
}
