import { Component, Input, Output, EventEmitter, ViewChild, ElementRef } from '@angular/core';
import * as pdfMake from 'pdfmake/build/pdfmake';
import * as pdfFonts from 'pdfmake/build/vfs_fonts';
const htmlToPdfmake = require('html-to-pdfmake');
(pdfMake as any).vfs = pdfFonts.pdfMake.vfs;
import { RichTextEditorConfig } from './model/editor-config.model';
@Component({
  selector: 'hpms-rich-texteditor',
  templateUrl: './rich-texteditor.component.html',
  styleUrls: ['./rich-texteditor.component.scss']
})
export class RichTexteditorComponent {
  richTextEditorConfig = new RichTextEditorConfig();
  @Input() set htmlContent(value: any) {
    this._htmlContent = value;
  }
  @Output() htmlOutput = new EventEmitter();
  private _htmlContent: any;

  get htmlContent() {
    return this._htmlContent;
  }
  onHtmlOutput($event) {
    this.htmlOutput.emit(this._htmlContent);
  }
  exportToPdf() {
    var html = htmlToPdfmake(this.htmlContent);
    const documentDefinition = { content: html };
    const reportName = 'report_' + new Date().toDateString() + '.pdf';
    pdfMake.createPdf(documentDefinition).download(reportName);
  }
  get hasExportData(): boolean {
    return Boolean(this.htmlContent);
  }
}
