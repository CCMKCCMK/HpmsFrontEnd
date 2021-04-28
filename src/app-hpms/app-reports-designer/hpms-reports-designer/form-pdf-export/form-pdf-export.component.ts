import { Component, Input, OnInit } from '@angular/core';
import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
pdfMake.vfs = pdfFonts.pdfMake.vfs;
@Component({
  selector: 'hpms-form-pdf-export',
  templateUrl: './form-pdf-export.component.html',
  styleUrls: ['./form-pdf-export.component.scss']
})
export class FormPdfExportComponent implements OnInit {
  @Input() component: any;
  @Input() submission: any;
  pdfconfig: any;
  private docDefinition: any;
  constructor() {}

  ngOnInit(): void {}
  onblob(data) {
    console.log('onblob', data);
    if (!data) {
      return;
    }
    this.docDefinition = {
      content: [
        {
          image: data,
          width: 500
        }
      ]
    };
  }
  onbase64(data) {
    console.log('onbase64', data);
  }
  onbuffer(data) {
    console.log('onbuffer', data);
  }
  download() {
    pdfMake.createPdf(this.docDefinition).download('test.pdf');
  }
}
