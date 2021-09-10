import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { LanguageOptionsComponent } from './language-options/language-options.component';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [LanguageOptionsComponent],
  imports: [CommonModule, TranslateModule, CustomControlsModule, FormsModule],
  exports: [LanguageOptionsComponent]
})
export class AppHpmsLanguageModule {}
