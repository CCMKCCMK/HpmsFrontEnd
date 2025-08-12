import { Component, Input, Output, EventEmitter, OnInit, OnDestroy } from '@angular/core';
import * as pdfMake from 'pdfmake/build/pdfmake';
import * as pdfFonts from 'pdfmake/build/vfs_fonts';
const htmlToPdfmake = require('html-to-pdfmake');
(pdfMake as any).vfs = pdfFonts.pdfMake.vfs;
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
@Component({
  selector: 'hpms-rich-texteditor',
  templateUrl: './rich-texteditor.component.html',
  styleUrls: ['./rich-texteditor.component.scss']
})
export class RichTexteditorComponent implements OnInit, OnDestroy {
  @Input() set htmlContent(value: any) {
    if (value) {
      this.setEditorContent(value);
    }
  }
  @Output() htmlOutput = new EventEmitter<string>();

  form: FormGroup;
  private formSubscription: Subscription;

  // Configuration for the ngx-quill editor
  quillConfig = {
    toolbar: [
      ['bold', 'italic', 'underline', 'strike'],
      ['blockquote', 'code-block'],
      [{ list: 'ordered' }, { list: 'bullet' }],
      [{ header: [1, 2, 3, 4, 5, 6, false] }],
      [{ color: [] }, { background: [] }],
      [{ align: [] }],
      ['link', 'image'],
      ['clean'] // remove formatting button
    ]
  };

  exportToPdf() {
    const htmlContent = this.form?.controls['editorContent']?.value?.trim();
    if (!htmlContent) {
      return;
    }
    const html = htmlToPdfmake(htmlContent);

    const documentDefinition = { content: html };
    const reportName = 'report_' + new Date().toDateString() + '.pdf';
    pdfMake.createPdf(documentDefinition).download(reportName);
  }
  ngOnInit() {
    this.form = new FormGroup({
      editorContent: new FormControl('', Validators.required)
    });
    this.formSubscription = this.form.get('editorContent').valueChanges.subscribe(value => {
      this.htmlOutput.emit(value);
    });
  }
  private setEditorContent(htmlContent: string) {
    this.form?.controls['editorContent']?.setValue(htmlContent);
  }
  ngOnDestroy() {
    if (this.formSubscription) {
      this.formSubscription.unsubscribe();
    }
  }
}
