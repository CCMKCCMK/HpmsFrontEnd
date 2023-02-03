import { NgModule } from '@angular/core';
import { RichTexteditorComponent } from './rich-texteditor/rich-texteditor.component';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { AngularEditorModule } from '@kolkov/angular-editor';
@NgModule({
  imports: [FormsModule, AngularEditorModule, TranslateModule],
  exports: [RichTexteditorComponent, AngularEditorModule],
  declarations: [RichTexteditorComponent]
})
export class AppRichTextEditorModule {}
