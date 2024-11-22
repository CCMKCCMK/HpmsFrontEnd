import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { HighlightPipe } from '../highlight-pipe';
import { AutoCompleteComponent } from './auto-complete-component';
import { ClarityModule } from '@clr/angular';

@NgModule({
  imports: [CommonModule, FormsModule, ClarityModule],
  declarations: [AutoCompleteComponent, HighlightPipe],
  exports: [AutoCompleteComponent, HighlightPipe]
})
export class AutoCompleteModule {}
