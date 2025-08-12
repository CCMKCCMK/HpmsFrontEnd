import { NgModule } from '@angular/core';
import { RichTexteditorComponent } from './rich-texteditor/rich-texteditor.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { QuillModule } from 'ngx-quill';

@NgModule({
  imports: [FormsModule, ReactiveFormsModule, QuillModule.forRoot()],
  exports: [RichTexteditorComponent],
  declarations: [RichTexteditorComponent]
})
export class AppRichTextEditorModule {}
