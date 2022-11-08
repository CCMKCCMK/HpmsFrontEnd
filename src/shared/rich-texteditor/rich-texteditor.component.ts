import { Component, Input, Output, EventEmitter, ViewChild } from '@angular/core';
import { HelperService } from '@shared/services/helper.service';
import { jqxEditorComponent } from 'jqwidgets-ng/jqxeditor';
import { jqxWindowComponent } from 'jqwidgets-ng/jqxwindow';
@Component({
  selector: 'hpms-rich-texteditor',
  templateUrl: './rich-texteditor.component.html',
  styleUrls: ['./rich-texteditor.component.scss']
})
export class RichTexteditorComponent {
  @ViewChild('hpmsWindow', { static: false }) hpmsWindow: jqxWindowComponent;
  @Input() set htmlContent(value: any) {
    if (value) {
      setTimeout(() => {
        this.hpmsTextEditor.val(value);
      }, 200);
    }
  }
  @Output() htmlOutput = new EventEmitter();

  @ViewChild('hpmsTextEditor') hpmsTextEditor: jqxEditorComponent;
  tools: string = 'bold italic underline | format font size | left center right | print | outdent indent';
  private _htmlContent: any;
  /**
   *
   */
  constructor(private helperService: HelperService) {}
  get getWidth(): any {
    return this.helperService.getWidth;
  }
  createCommand = (name: string): any => {
    switch (name) {
      case 'font':
        return {
          init: (widget: any): void => {
            widget.jqxDropDownList({
              source: [
                { label: 'Arial', value: 'Arial, Helvetica, sans-serif' },
                { label: 'Comic Sans MS', value: '"Comic Sans MS", cursive, sans-serif' },
                { label: 'Courier New', value: '"Courier New", Courier, monospace' },
                { label: 'Georgia', value: 'Georgia,serif' }
              ]
            });
          }
        };
      case 'size':
        return {
          init: (widget: any): void => {
            widget.jqxDropDownList({
              source: [
                { label: '8pt', value: 'xx-small' },
                { label: '12pt', value: 'small' },
                { label: '18pt', value: 'large' },
                { label: '36pt', value: 'xx-large' }
              ]
            });
          }
        };
      case 'print':
        return {
          type: 'button',
          tooltip: 'Print',
          init: (widget: any): void => {
            widget.jqxButton({ height: 25, width: 40 });
            widget.html('<span style="line-height: 23px;">Print</span>');
          },
          refresh: (widget: any, style: any): void => {
            // do something here when the selection is changed.
          },
          action: (widget: any, style: any): void => {
            // return nothing and perform a custom action.
            this.hpmsTextEditor.print();
          }
        };
    }
  };
  get htmlContent() {
    return this._htmlContent;
  }
  Change($event) {
    this.htmlOutput.emit(this.hpmsTextEditor?.val());
  }
}
