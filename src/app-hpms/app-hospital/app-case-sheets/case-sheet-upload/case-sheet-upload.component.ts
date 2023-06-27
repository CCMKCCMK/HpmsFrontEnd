import { Component } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { PatientCaseSheetDetailsService } from '../case-sheet-details/service/patient-case-sheet-details.service';
import { PatientCaseSheetDetails } from '../models/patient-case-sheet-details.model';
import { CaseSheetUploadService } from './services/case-sheet-upload.service';

@Component({
  selector: 'hpms-case-sheet-upload',
  templateUrl: './case-sheet-upload.component.html',
  styleUrls: ['./case-sheet-upload.component.scss'],
  providers: [CaseSheetUploadService, PatientCaseSheetDetailsService]
})
export class CaseSheetUploadComponent {
  uploadedMedia: Array<any> = [];
  files: any;

  constructor(private caseSheetUploadService: CaseSheetUploadService) {}

  onFileBrowse(event: Event) {
    const target = event.target as HTMLInputElement;
    this.files = target.files;
  }
  get isFileUploaded(): boolean {
    return this.files?.length > 0;
  }

  processFiles() {
    this.uploadedMedia = [];
    const currentDate = new Date().toDateString();
    for (const file of this.files) {
      var reader = new FileReader();
      reader.readAsDataURL(file); // read file as data url
      reader.onload = (event: any) => {
        // called once readAsDataURL is completed

        const caseSheetDetails: PatientCaseSheetDetails = {
          csid: 0,
          csdid: 0,
          name: file?.name,
          fileName: file?.name,
          capturedImages: null,
          urlData: event?.target?.result,
          leafDate: currentDate,
          uploadDate: currentDate
        };
        this.uploadedMedia.push({
          FileName: file.name,
          FileSize: this.caseSheetUploadService.getFileSize(file.size) + ' ' + this.caseSheetUploadService.getFileSizeUnit(file.size),
          FileType: file.type,
          FileUrl: event.target.result,
          FileProgessSize: 0,
          FileProgress: 0,
          caseSheetDetails: caseSheetDetails,
          ngUnsubscribe: new Subject<any>()
        });
        this.startProgress(this.uploadedMedia.length - 1);
      };
    }
  }

  async startProgress(index) {
    let filteredFile = this.uploadedMedia.filter((u, index) => index === index).pop();

    if (filteredFile != null) {
      let fileSize = this.caseSheetUploadService.getFileSize(filteredFile.size);
      let fileSizeInWords = this.caseSheetUploadService.getFileSizeUnit(filteredFile.size);
      if (this.caseSheetUploadService.isApiSetup) {
        let formData = new FormData();
        formData.append('File', filteredFile);
        this.caseSheetUploadService
          .uploadMedia(filteredFile?.caseSheetDetails)
          .pipe(takeUntil(filteredFile.ngUnsubscribe))
          .subscribe(
            (res: any) => {
              if (res.status === 'progress') {
                let completedPercentage = parseFloat(res.message);
                filteredFile.FileProgessSize = `${((fileSize * completedPercentage) / 100).toFixed(2)} ${fileSizeInWords}`;
                filteredFile.FileProgress = completedPercentage;
              } else if (res.status === 'completed') {
                filteredFile.Id = res.Id;

                filteredFile.FileProgessSize = fileSize + ' ' + fileSizeInWords;
                filteredFile.FileProgress = 100;
              } else {
                filteredFile.FileProgessSize = fileSize + ' ' + fileSizeInWords;
                filteredFile.FileProgress = 100;
              }
            },
            (error: any) => {
              console.log('file upload error');
              console.log(error);
            }
          );
      } else {
        for (var f = 0; f < fileSize + fileSize * 0.0001; f += fileSize * 0.01) {
          filteredFile.FileProgessSize = f.toFixed(2) + ' ' + fileSizeInWords;
          var percentUploaded = Math.round((f / fileSize) * 100);
          filteredFile.FileProgress = percentUploaded;
          await this.fakeWaiter(Math.floor(Math.random() * 35) + 1);
        }
      }
    }
  }

  fakeWaiter(ms: number) {
    return new Promise(resolve => {
      setTimeout(resolve, ms);
    });
  }

  removeImage(idx: number) {
    this.uploadedMedia = this.uploadedMedia.filter((u, index) => index !== idx);
  }
}
