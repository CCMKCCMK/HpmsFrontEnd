import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { tap, delay } from 'rxjs/operators';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { PdfHelperService } from 'app-hpms/services/pdf-helper.service';
@Component({
  selector: 'hpms-pdf-viewer',
  templateUrl: './hpms-pdf-viewer.component.html',
  styleUrls: ['./hpms-pdf-viewer.component.scss']
})
export class HpmsPdfViewerComponent implements OnInit {
  @ViewChild('iFrameResult') iFrameResult: ElementRef;
  showPdf = false;
  url: SafeResourceUrl;
  constructor(private pdfHelperService: PdfHelperService, private sanitizer: DomSanitizer) {}

  ngOnInit(): void {
    this.pdfHelperService
      .showPdfViewer$()
      .pipe(
        tap(response => {
          if (response) {
            this.url = this.transform(this.pdfHelperService.fileBlobUrl);
          }
        }),
        delay(500)
      )
      .subscribe(() => (this.showPdf = true));
  }
  transform(url) {
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }
}
