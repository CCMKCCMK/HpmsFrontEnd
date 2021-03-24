import { Component, Input, Output, EventEmitter } from '@angular/core';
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
}
