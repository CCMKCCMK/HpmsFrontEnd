import { Component, Input, Output, EventEmitter, ViewChild, ElementRef, OnInit, OnDestroy } from '@angular/core';
import * as pdfMake from 'pdfmake/build/pdfmake';
import * as pdfFonts from 'pdfmake/build/vfs_fonts';
const htmlToPdfmake = require('html-to-pdfmake');
(pdfMake as any).vfs = pdfFonts.pdfMake.vfs;
import { Editor, Toolbar, Validators } from 'ngx-editor';
import { FormControl, FormGroup } from '@angular/forms';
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
  @Output() htmlOutput = new EventEmitter();
  editor: Editor;
  form: FormGroup;
  exportToPdf() {
    const htmlContent = this.form?.controls['editorContent']?.value?.trim();
    if (!Boolean(htmlContent)) {
      return;
    }
    var html = htmlToPdfmake(htmlContent);

    const documentDefinition = { content: html };
    const reportName = 'report_' + new Date().toDateString() + '.pdf';
    pdfMake.createPdf(documentDefinition).download(reportName);
  }
  toolbar: Toolbar = [
    ['bold', 'italic'],
    ['underline', 'strike'],
    ['code', 'blockquote'],
    ['ordered_list', 'bullet_list'],
    [{ heading: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] }],
    ['link', 'image'],
    ['text_color', 'background_color'],
    ['align_left', 'align_center', 'align_right', 'align_justify']
  ];
  ngOnInit() {
    this.editor = new Editor();
    this.form = new FormGroup({
      editorContent: new FormControl({ value: '', disabled: false }, Validators.required())
    });
    this.form?.valueChanges.subscribe(x => {
      this.htmlOutput.emit(x['editorContent']);
    });
  }
  private setEditorContent(htmlContent) {
    this.form?.controls['editorContent']?.setValue(htmlContent);
  }
  ngOnDestroy() {
    this.editor?.destroy();
  }
}
