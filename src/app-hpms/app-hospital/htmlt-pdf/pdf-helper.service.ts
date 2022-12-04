import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map } from 'rxjs/operators';
import { Subject, Observable } from 'rxjs';
import { PrescriptionConstants } from 'app-hpms/app-in-patient-management/hospital-prescription-management/view-prescriptions/constants/prescription-constants';
@Injectable({ providedIn: 'root' })
export class PdfHelperService {
  base64data: any;
  private _showPdfViewer$ = new Subject<Boolean>();
  private fileUrl = '';
  private _fileName: string;
  constructor(private baseService: BaseService, private helperService: HelperService) {}
  showPdfViewer$(): Observable<Boolean> {
    return this._showPdfViewer$.asObservable();
  }
  get fileBlobUrl() {
    return this.fileUrl;
  }
  openMedicalBill(id: number) {
    this._fileName = 'Hpms_mbill_' + id;
    return this.baseService.DownloadFile(ApiUrl.Document.PrintPdf.printMedicalBill + id.toString()).pipe(
      map(data => {
        this.openPdfFile(data);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, PrescriptionConstants.message.error.saveError);
      })
    );
  }
  openLaboratoryBill(id: number) {
    this._fileName = 'Hpms_lbill_' + id;
    return this.baseService.DownloadFile(ApiUrl.Document.PrintPdf.printLaboratoryBill + id.toString()).pipe(
      map(data => {
        this.openPdfFile(data);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, PrescriptionConstants.message.error.saveError);
      })
    );
  }
  openLaboratoryReport(id: number) {
    this._fileName = 'Hpms_lreport_' + id;
    return this.baseService.DownloadFile(ApiUrl.Document.PrintPdf.printLaboratoryReport + id.toString()).pipe(
      map(data => {
        this.openPdfFile(data);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, PrescriptionConstants.message.error.saveError);
      })
    );
  }
  openPrescription(id: number) {
    this._fileName = 'Hpms_presc_' + id;
    return this.baseService.DownloadFile(ApiUrl.Document.PrintPdf.printPrescription + id.toString()).pipe(
      map(data => {
        this.openPdfFile(data);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, PrescriptionConstants.message.error.saveError);
      })
    );
  }
  get saveFileName(): string {
    return this._fileName;
  }
  private openPdfFile(response: any) {
    const blob = response as Blob;

    this.fileUrl = URL.createObjectURL(blob);
    this._showPdfViewer$.next(true);
  }
}
