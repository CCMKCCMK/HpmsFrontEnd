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
import { DoctorsPrescription } from '../prescription/model/doctor-prescription';
import { AppCustomSettingsService } from 'app-hpms/commons/services/app-custom-settings.service';

@Injectable({ providedIn: 'root' })
export class PrescriptionPrintHelperService {
  private printData: PrintData = <PrintData>{
    detailsWidth: ['*', 'auto', 'auto', 'auto']
  };
  private action: PrintAction;
  private data: DoctorsPrescription;
  constructor(
    private hpmsInvoicePrintingService: HpmsInvoicePrintingService,
    private hospitalManagementService: HospitalManagementService,
    private dateFieldHelperService: DateFieldHelperService,
    private appCustomSettingsService: AppCustomSettingsService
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
    this.hpmsInvoicePrintingService.defineDocument(this.printData);
    this.hpmsInvoicePrintingService.print(this.action, `prescription_${this.data?.patientId}_${this.data?.patientName}.pdf`);
  }
  private mapHeaderRows() {
    const headerRows: PrintColumn[] = [
      { content: 'Item Name' },
      { content: 'Quantity' },
      { content: 'Frequency' },
      { content: 'Instructions' }
    ];
    this.printData.headerRows = headerRows;
  }
  private mapDetailRows() {
    const detailRows: PrintRow[] = [];
    this.data?.doctorsPrescriptionDetails?.forEach(billDetail => {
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
    details.qrContent = `${this.data?.patientId}-${this.data?.patientName}`;
    details.addTotalRow = false;
    this.printData.details = details;
    this.mapAdditonalDetailRows();
  }
  private mapAdditonalDetailRows() {
    const printDetailAdditionalRows: PrintDetailAdditionalRows[] = [];
    const ptId = this.data?.patientId?.toString()
      ? this.appCustomSettingsService?.settings?.patientIdPrefix + this.data?.patientId.toString()
      : '---';
    const detailColumn1 = [
      { text: 'Patient # :', width: '25%', bold: true, alignment: 'left' },
      { text: ptId, width: '*', alignment: 'left' },
      { text: 'Patient Name :', width: '25%', bold: true, alignment: 'left' },
      { text: this.data?.patientName, width: '25%', alignment: 'left' }
    ];
    const detailColumn2 = [
      { text: 'Contact :', width: '25%', bold: true, alignment: 'left' },
      { text: this.data?.patientPhone, width: '25%', alignment: 'left' },
      { text: 'Date :', width: '25%', bold: true, alignment: 'left' },
      { text: this.dateFieldHelperService.formatDateValue(this.data?.createdDate), width: '25%', alignment: 'left' }
    ];
    printDetailAdditionalRows.push({ columns: detailColumn1 }, { columns: detailColumn2 });
    const measurementColumn = [];
    if (this.data?.temprature) {
      measurementColumn.push({ text: 'Temprature :', width: 'auto', bold: true, alignment: 'left', margin: [0, 0, 15, 0] });
      measurementColumn.push({ text: this.data?.temprature, width: 'auto', alignment: 'left', margin: [0, 0, 15, 0] });
    }
    if (this.data?.spo2) {
      measurementColumn.push({ text: 'SPO2 :', width: 'auto', bold: true, alignment: 'left', margin: [0, 0, 15, 0] });
      measurementColumn.push({ text: this.data?.spo2, width: 'auto', alignment: 'left', margin: [0, 0, 15, 0] });
    }
    if (this.data?.bp) {
      measurementColumn.push({ text: 'BP :', width: 'auto', bold: true, alignment: 'left', margin: [0, 0, 15, 0] });
      measurementColumn.push({ text: this.data?.bp, width: 'auto', alignment: 'left', margin: [0, 0, 15, 0] });
    }
    if (this.data?.pr) {
      measurementColumn.push({ text: 'PR :', width: 'auto', bold: true, alignment: 'left', margin: [0, 0, 10, 0] });
      measurementColumn.push({ text: this.data?.pr, width: 'auto', alignment: 'left', margin: [0, 0, 10, 0] });
    }
    printDetailAdditionalRows.push({
      columns: measurementColumn
    });

    printDetailAdditionalRows.push(
      {
        columns: [
          { text: 'Doctor Name :', width: '10%', bold: true, alignment: 'left', margin: [0, 0, 15, 0] },
          {
            text: 'Dr.' + this.data?.doctorName + ' , ' + this.data?.qualification,
            width: '40%',
            alignment: 'left',
            margin: [0, 0, 15, 0]
          },
          { text: 'Reg.No :', width: '15%', bold: true, alignment: 'left', margin: [0, 0, 15, 0] },
          {
            text: this.data?.regNo,
            width: '35%',
            alignment: 'left',
            margin: [0, 0, 15, 0]
          }
        ]
      },
      {
        columns: [
          { text: 'Notes :', width: '10%', bold: true, alignment: 'left', margin: [0, 0, 0, 0] },
          {
            text: this.data?.generalInstruction ? this.data?.generalInstruction : 'N/A',
            width: '30%',
            alignment: 'left',
            margin: [0, 0, 0, 0]
          }
        ]
      }
    );
    this.printData.details.printDetailAdditionalRows = printDetailAdditionalRows;
  }
}
