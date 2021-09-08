import { Component, ViewEncapsulation, Input, Output, OnChanges, ElementRef, EventEmitter } from '@angular/core';
import { HtmltPdfConverter } from '../htmlt-pdf/htmlt-pdf.converter';

@Component({
  selector: 'hpms-print-item',
  encapsulation: ViewEncapsulation.None,
  templateUrl: './print-item.component.html',
  styleUrls: ['./print-item.component.scss']
})
export class PrintItemComponent implements OnChanges {
  // tslint:disable-next-line: no-input-rename
  @Input('section') section: string;
  @Input('fileNameWithExt') fileNameWithExt: string;
  @Output() sectionChange = new EventEmitter<any>();

  constructor(private ele: ElementRef) {
    if (this.section === undefined) {
      this.section = '';
    }
  }

  ngOnChanges(changes) {
    if (changes.section && changes.section.currentValue !== undefined && changes.section.currentValue !== '') {
    }
  }

  afterPrint() {
    this.ele.nativeElement.children[0].innerHTML = '';
    this.sectionChange.emit('');
    this.section = '';
  }

  exportPrint() {
    const htmlConverter = new HtmltPdfConverter();
    htmlConverter.captureScreen(this.section, this.fileNameWithExt);
  }

   get enableReportPrint() {
    return Boolean(this.ele?.nativeElement?.children?.length > 0 && this.ele.nativeElement.children[0].innerHTML);
  }
}
