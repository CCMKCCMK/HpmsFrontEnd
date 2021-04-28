import { Injectable } from '@angular/core';
//import jspdf from 'jspdf';
import { HospitalReportDesignerDetails } from '../models/hospital-report-designer-details.model';
import { ReportPrinting } from '../models/report-printer.model';
import { HospitalManagementService } from 'app-hpms/app-admin/hospital-management/service/hospital-management.service';
import { HospitalMaster } from 'app-hpms/app-admin/hospital-management/model/hospital-master.model';
import { map } from 'rxjs/operators';
@Injectable({ providedIn: 'root' })
export class ReportPrinterService {
  private hospitalMaster: HospitalMaster = <HospitalMaster>{};
  // private doc: jspdf;
  constructor(private hospitalManagementService: HospitalManagementService) {}
  generatAndPrintHospitalReport(hospitalReportDesignerDetails: HospitalReportDesignerDetails) {
    const reportContent = hospitalReportDesignerDetails.reportContent ? JSON.parse(hospitalReportDesignerDetails.reportContent) : [];
    const reportInputValue = hospitalReportDesignerDetails.reportInputValue
      ? JSON.parse(hospitalReportDesignerDetails.reportInputValue)
      : undefined;
    if (reportContent.length === 0) {
      return;
    }
    // this.doc = new jspdf('p', 'mm', 'a4'); // A4 size page of PDF
    // this.loadHospitalDetail().subscribe(() => {
    //   const totalYHeader = this.setReportHeader(hospitalReportDesignerDetails.masterReportName);
    //   const reportFields = this.mergeReportContentAndValue(reportContent, reportInputValue);
    //   let yPosition = 15;
    //   let index = 1;

    //   reportFields.forEach(element => {
    //     if (index === 1) {
    //       this.doc.setFont('bold');
    //       this.doc.text(element.label.value, element.label.xPosition as number, totalYHeader + yPosition);

    //       this.doc.setFont('normal');
    //       this.doc.text(element.text.value, element.text.xPosition as number, totalYHeader + yPosition);
    //     } else {
    //       const yPos = index * yPosition;

    //       this.doc.setFont('bold');
    //       this.doc.text(element.label.value, element.label.xPosition as number, totalYHeader + yPos - 6);

    //       this.doc.setFont('normal');
    //       this.doc.text(element.text.value, element.text.xPosition as number, totalYHeader + yPos - 6);
    //     }

    //     index++;
    //   });
    //   //
    //   const url = this.doc.output('bloburl').toString();
    //   window.open(url);
    // });
  }
  private mergeReportContentAndValue(reportContent: any[], reportInputValue: any): ReportPrinting[] {
    const formPrintFields: ReportPrinting[] = [];
    const labelXPosition = 10;
    const textXPosition = 35;
    reportContent.forEach(element => {
      const value = reportInputValue[element.key];
      const field: ReportPrinting = {
        label: { value: element.label, xPosition: labelXPosition },
        text: { value: value, xPosition: textXPosition }
      };
      formPrintFields.push(field);
    });
    return formPrintFields;
  }
  private setReportHeader(masterReportName: string) {
    // const imageyPosition = 10;
    // const imageHeight = 20;
    // const headerxPosition = 140;
    // this.doc.setFont('courier');
    // this.doc.addImage(this.hospitalMaster.imageUrl, 'JPEG', 10, imageyPosition, 20, imageHeight);
    // this.doc.setFont('normal');
    // this.doc.setFontSize(18);
    // this.doc.text(this.hospitalMaster.hospitalName, headerxPosition, imageyPosition);
    // this.doc.setFont('bold');
    // this.doc.setFontSize(14);
    // this.doc.text(masterReportName, 70, imageyPosition + imageHeight / 2);
    // this.doc.setFontSize(10);
    // this.doc.setFont('normal');
    // this.doc.text(this.hospitalMaster.hospitalAddress, headerxPosition, imageyPosition + 8);
    // this.doc.text('Phone # : ' + this.hospitalMaster.contact, headerxPosition, imageyPosition + 16);
    // this.doc.text('Email  : ' + this.hospitalMaster.emailId, headerxPosition, imageyPosition + 24);
    // this.doc.line(0, imageyPosition + 34, 300, imageyPosition + 34); // horizontal line
    return 40; //Total y Position
  }
  private loadHospitalDetail() {
    return this.hospitalManagementService.get(0).pipe(
      map(response => {
        this.hospitalMaster = response;
      })
    );
  }
}
