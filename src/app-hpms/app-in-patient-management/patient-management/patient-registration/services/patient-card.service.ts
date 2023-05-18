import { Injectable } from '@angular/core';
import { PrintAction } from '@reusables/printables/constants/print-action';
import { HpmsCardPrintingService } from '@reusables/printables/hpms-patient-card-printing.service';
import { PrintingCard } from '@reusables/printables/models/print-card-model';
import { ThermalPrintBody } from '@reusables/thermal-printing/model/thermal-print-body.model';
import { ThermalPrintData } from '@reusables/thermal-printing/model/thermal-print-data.model';
import { ThermalPrintFooter } from '@reusables/thermal-printing/model/thermal-print-footer.model';
import { ThermalPrintHeader } from '@reusables/thermal-printing/model/thermal-print-header.model';
import { HospitalManagementService } from 'app-hpms/app-admin/hospital-management/service/hospital-management.service';
import { QrCodeConfig } from 'app-hpms/constants/App.Enums';
import { map, tap } from 'rxjs/operators';
import { PatientRegistration } from '../model/patient-registration.model';
import { AppCustomSettingsService } from 'app-hpms/commons/services/app-custom-settings.service';

@Injectable()
export class PatientCardPrintHelperService {
  private action: PrintAction;
  private data: PatientRegistration;
  constructor(
    private hpmsPrintingService: HpmsCardPrintingService,
    private hospitalManagementService: HospitalManagementService,
    private appCustomSettingsService: AppCustomSettingsService
  ) {}
  printSingleCard(data: PatientRegistration, action: PrintAction) {
    this.data = data;
    this.action = action;
    const printingCard: PrintingCard = <PrintingCard>{};
    this.hospitalManagementService.get(0).subscribe(header => {
      printingCard.header = header?.hospitalName;
      printingCard.subHeader = header?.hospitalAddress;
      printingCard.phone = header?.contact;
      printingCard.email = header?.emailId;
      printingCard.logo = header?.imageUrl;
      printingCard.footer = header?.certification;
      printingCard.qrContent = this.getQrCodeContent(data);
      printingCard.name = this.getPatientNameId(data);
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
        printingCard.subHeader = header?.hospitalAddress;
        printingCard.phone = header?.contact;
        printingCard.email = header?.emailId;
        printingCard.logo = header?.imageUrl;
        printingCard.footer = header?.certification;
        printingCard.qrContent = this.getQrCodeContent(data);
        printingCard.name = this.getPatientNameId(data);
        printingCard.useQr = true;
        printingCards.push(printingCard);
      });
      const fileName = `patient_cards_${new Date().toString()}.pdf`;
      this.hpmsPrintingService.printMultipleCards(printingCards, action, fileName);
    });
  }
  printPatientToken(name: string, token: string, appointmentDate: any, doctorName: string, fee: number) {
    const thermalPrintData: ThermalPrintData = <ThermalPrintData>{
      header: <ThermalPrintHeader>{},
      footer: <ThermalPrintFooter>{},
      thermalPrintBody: <ThermalPrintBody>{}
    };
    return this.hospitalManagementService.get(0).pipe(
      tap(header => {
        thermalPrintData.header.title = header?.hospitalName;
        thermalPrintData.header.address = header?.hospitalAddress;
        thermalPrintData.header.phone = header?.contact;
        thermalPrintData.header.email = header?.emailId;
        thermalPrintData.thermalPrintBody.isTable = true;
        thermalPrintData.thermalPrintBody.columnHeaders = [
          {
            name: 'Particulars',
            alignment: 'left',
            bold: true
          }
        ];
        thermalPrintData.thermalPrintBody.rows = [[name], ['Dr .' + doctorName], ['TOKEN # ' + token], [appointmentDate], [fee]];
        // thermalPrintData.thermalPrintBody.printData = [
        //   {
        //     data: name,
        //     bold: true,
        //     alignment: 'left',
        //     fontSize: 16,
        //     isBarCodeText: false
        //   },
        //   {
        //     data: 'TOKEN # ' + token,
        //     bold: true,
        //     alignment: 'left',
        //     fontSize: 16,
        //     isBarCodeText: false
        //   },
        //   {
        //     data: appointmentDate,
        //     bold: true,
        //     alignment: 'left',
        //     fontSize: 12,
        //     isBarCodeText: false,
        //     fontStyle: 'italic'
        //   }
        // ];
      }),
      map(() => {
        return thermalPrintData;
      })
    );
  }
  private getPatientNameId(data: PatientRegistration) {
    if (!data?.patientid || data?.patientid <= 0) {
      return '';
    }
    const patientId = data?.patientname + ' / ' + this.appCustomSettingsService?.settings?.patientIdPrefix + data?.patientid;
    return patientId;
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
