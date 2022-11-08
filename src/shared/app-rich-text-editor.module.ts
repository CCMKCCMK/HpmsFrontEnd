import { NgModule } from '@angular/core';
import { RichTexteditorComponent } from './rich-texteditor/rich-texteditor.component';
import { jqxEditorModule } from 'jqwidgets-ng/jqxeditor';
import { jqxWindowModule } from 'jqwidgets-ng/jqxwindow';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';

@NgModule({
  imports: [FormsModule, jqxEditorModule, jqxWindowModule, TranslateModule],
  exports: [RichTexteditorComponent, jqxEditorModule, jqxWindowModule],
  declarations: [RichTexteditorComponent]
})
export class AppRichTextEditorModule {}
