import { Injectable } from '@angular/core';
import { PrintAction } from '@reusables/printables/constants/print-action';
import { HpmsCardPrintingService } from '@reusables/printables/hpms-patient-card-printing.service';
import { PrintingCard } from '@reusables/printables/models/print-card-model';
import { HospitalManagementService } from 'app-hpms/app-admin/hospital-management/service/hospital-management.service';
import { QrCodeConfig } from 'app-hpms/constants/App.Enums';
import { PatientRegistration } from '../model/patient-registration.model';

@Injectable()
export class PatientCardPrintHelperService {
  private action: PrintAction;
  private data: PatientRegistration;
  constructor(private hpmsPrintingService: HpmsCardPrintingService, private hospitalManagementService: HospitalManagementService) {}
  printSingleCard(data: PatientRegistration, action: PrintAction) {
    this.data = data;
    this.action = action;
    const printingCard: PrintingCard = <PrintingCard>{};
    this.hospitalManagementService.get(0).subscribe(header => {
      printingCard.header = header?.hospitalName;
      printingCard.subHeader = header?.hospitalName;
      printingCard.phone = header?.contact;
      printingCard.email = header?.emailId;
      printingCard.logo = header?.imageUrl;
      printingCard.footer = header?.certification;
      printingCard.qrContent = this.getQrCodeContent(data);
      printingCard.useQr = true;
      const fileName = `patient_${this.data?.patientid}_${this.data?.patientname}.pdf`;
      this.hpmsPrintingService.printMultipleCards([printingCard], action, fileName);
    });
  }
  printMultipleCard(datas: PatientRegistration[], action: PrintAction) {
    const printingCards: PrintingCard[] = [];
    this.hospitalManagementService.get(0).subscribe(header => {
      datas.forEach(data => {
        const printingCard: PrintingCard = <PrintingCard>{};
        printingCard.header = header?.hospitalName;
        printingCard.subHeader = header?.hospitalName;
        printingCard.phone = header?.contact;
        printingCard.email = header?.emailId;
        printingCard.logo = header?.imageUrl;
        printingCard.footer = header?.certification;
        printingCard.qrContent = this.getQrCodeContent(data);
        printingCard.name = data?.patientname;
        printingCard.useQr = true;
        printingCards.push(printingCard);
      });
      const fileName = `patient_cards_${new Date().toString()}.pdf`;
      this.hpmsPrintingService.printMultipleCards(printingCards, action, fileName);
    });
  }
  private getQrCodeContent(data: PatientRegistration) {
    if (!data?.patientid || data?.patientid <= 0) {
      return '';
    }
    const patientId = data?.patientid;
    const qrContentArray = [QrCodeConfig.qrCodePatientPrefix];
    for (let index = 0; index < QrCodeConfig.dataOccurance; index++) {
      qrContentArray.push(patientId);
    }
    return qrContentArray.join(',');
  }
}
