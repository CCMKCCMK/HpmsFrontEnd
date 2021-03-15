import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { PdfHelperService } from 'app-hpms/app-hospital/htmlt-pdf/pdf-helper.service';
import { tap, delay } from 'rxjs/operators';
@Component({
  selector: 'hpms-pdf-viewer',
  templateUrl: './hpms-pdf-viewer.component.html',
  styleUrls: ['./hpms-pdf-viewer.component.scss']
})
export class HpmsPdfViewerComponent implements OnInit {
  @ViewChild('iFrameResult') iFrameResult: ElementRef;
  _showPdf = false;
  url: any;
  constructor(private pdfHelperService: PdfHelperService) {}

  ngOnInit(): void {
    this.pdfHelperService
      .showPdfViewer$()
      .pipe(
        tap(response => {
          if (response) {
            this.url = this.pdfHelperService.fileBlobUrl;
          }
        }),
        delay(500)
      )
      .subscribe(() => {
        const printWindow = window.open(this.url);
        printWindow.print();
      });
  }
  get showPdf() {
    return this._showPdf;
  }
  close() {
    this._showPdf = false;
  }
}
