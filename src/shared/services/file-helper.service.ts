import { Injectable } from '@angular/core';
import { BaseService } from './base.service';
import { saveAs } from 'file-saver';
@Injectable({
  providedIn: 'root'
})
export class FileHelperService {
  constructor(private baseService: BaseService) {}
  downloadFile(url, filePath: string) {
    const fileData = { filePath: filePath };
    const fileName = filePath.replace(/^.*[\\\/]/, '');
    this.baseService.DownloadFilePostData(url, fileData).subscribe(response => {
      this.showFile(response, fileName);
    });
  }
  private showFile(blob: Blob, fileName: string) {
    saveAs(blob, fileName);
  }
}
