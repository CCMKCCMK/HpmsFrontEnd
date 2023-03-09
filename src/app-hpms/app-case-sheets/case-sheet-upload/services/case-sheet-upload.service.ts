import { Injectable } from '@angular/core';
import { HttpEventType } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { BaseService } from '@shared/services/base.service';
import { FileHelperService } from '@shared/services/file-helper.service';
import { HelperService } from '@shared/services/helper.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { PatientCaseSheetDetailsService } from 'app-hpms/app-case-sheets/case-sheet-details/service/patient-case-sheet-details.service';
import { PatientCaseSheetDetails } from 'app-hpms/app-case-sheets/models/patient-case-sheet-details.model';

@Injectable()
export class CaseSheetUploadService {
  fileSizeUnit: number = 1024;
  public isApiSetup = true;

  constructor(
    private patientCaseSheetDetailsService: PatientCaseSheetDetailsService,
    private baseService: BaseService,
    private snackBarService: SnackBarService,
    private helperService: HelperService,
    private fileHelperService: FileHelperService
  ) {}

  getFileSize(fileSize: number): number {
    if (fileSize > 0) {
      if (fileSize < this.fileSizeUnit * this.fileSizeUnit) {
        fileSize = parseFloat((fileSize / this.fileSizeUnit).toFixed(2));
      } else if (fileSize < this.fileSizeUnit * this.fileSizeUnit * this.fileSizeUnit) {
        fileSize = parseFloat((fileSize / this.fileSizeUnit / this.fileSizeUnit).toFixed(2));
      }
    }

    return fileSize;
  }

  getFileSizeUnit(fileSize: number) {
    let fileSizeInWords = 'bytes';

    if (fileSize > 0) {
      if (fileSize < this.fileSizeUnit) {
        fileSizeInWords = 'bytes';
      } else if (fileSize < this.fileSizeUnit * this.fileSizeUnit) {
        fileSizeInWords = 'KB';
      } else if (fileSize < this.fileSizeUnit * this.fileSizeUnit * this.fileSizeUnit) {
        fileSizeInWords = 'MB';
      }
    }

    return fileSizeInWords;
  }

  uploadMedia(caseSheetDetails: PatientCaseSheetDetails) {
    return this.patientCaseSheetDetailsService.saveWithProgress(caseSheetDetails).pipe(
      map(event => {
        switch (event.type) {
          case HttpEventType.UploadProgress:
            const progress = Math.round((100 * event.loaded) / event.total);
            return { status: 'progress', message: progress };

          case HttpEventType.Response:
            return event.body;
          default:
            return `Unhandled event: ${event.type}`;
        }
      })
    );
  }
}
