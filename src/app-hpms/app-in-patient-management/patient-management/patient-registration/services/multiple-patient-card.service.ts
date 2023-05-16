import { Injectable } from '@angular/core';
import { PrintAction } from '@reusables/printables/constants/print-action';
import { PrintData } from '@reusables/printables/models/print-data.model';
import { PrintDetailAdditionalRows } from '@reusables/printables/models/print-detail-additional-rows.model';
import { PrintDetailColumn } from '@reusables/printables/models/print-detail-column.model';
import { PrintDetail } from '@reusables/printables/models/print-detail.model';
import { HospitalManagementService } from 'app-hpms/app-admin/hospital-management/service/hospital-management.service';
import { QrCodeConfig } from 'app-hpms/constants/App.Enums';
import { PatientRegistration } from '../model/patient-registration.model';
import { AppCustomSettingsService } from 'app-hpms/commons/services/app-custom-settings.service';

@Injectable()
export class MultiplePatientCardPrintService {
  private printMultipleCards: PrintData[] = [];
  private printData: PrintData = <PrintData>{
    detailsWidth: ['*', 'auto', 'auto', 'auto']
  };
  private action: PrintAction;
  private data: PatientRegistration;
  constructor(private hospitalManagementService: HospitalManagementService, private appCustomSettingsService: AppCustomSettingsService) {}
  printAllCards(allPatients: PatientRegistration[], action: PrintAction) {
    allPatients.forEach(patient => {
      this.setSingleCard(patient, action);
      this.printMultipleCards.push(this.printData);
    });
  }
  private setSingleCard(data: PatientRegistration, action: PrintAction) {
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
    this.addPdfBody();
    //this.hpmsPrintingService.defineDocument(this.printData);
    //this.hpmsPrintingService.print(this.action, `patient_${this.data?.patientid}_${this.data?.patientname}.pdf`);
  }
  private addPdfBody() {
    this.printData.details = <PrintDetail>{};
    const printDetailAdditionalRows: PrintDetailAdditionalRows[] = [];
    const detailColumn: PrintDetailColumn[] = [{ qr: this.qrCodeContent, fit: '50', margin: [0, 10, 0, 70] }];
    const detailColumn1: PrintDetailColumn[] = [
      { text: 'ID:', bold: true, width: '*', alignment: 'left', margin: [40, -35, 0, 0] },
      {
        text: this.appCustomSettingsService?.settings?.patientIdPrefix + this.data?.patientid.toString(),
        width: '*',
        alignment: 'left',
        margin: [0, -135, 0, 0]
      }
    ];
    const detailColumn2: PrintDetailColumn[] = [
      { text: 'Name:', bold: true, width: '*', alignment: 'left', margin: [40, -35, 0, 0] },
      { text: this.data?.patientname, width: '*', alignment: 'left', margin: [0, -35, 0, 0] }
    ];
    printDetailAdditionalRows.push({ columns: detailColumn }, { columns: detailColumn1 }, { columns: detailColumn2 });
    this.printData.details.printDetailAdditionalRows = printDetailAdditionalRows;
  }
  private get qrCodeContent() {
    if (!this.data?.patientid || this.data?.patientid <= 0) {
      return '';
    }
    const patientId = this.data?.patientid;
    const qrContentArray = [QrCodeConfig.qrCodePatientPrefix];
    for (let index = 0; index < QrCodeConfig.dataOccurance; index++) {
      qrContentArray.push(patientId);
    }
    return qrContentArray.join(',');
  }
}
