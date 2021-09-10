import { NgModule } from '@angular/core';
import { NgxKjuaModule } from 'ngx-kjua';
import { ZXingScannerModule } from '@zxing/ngx-scanner';
import { HpmsScannerComponent } from './hpms-scanner/hpms-scanner.component';
import { ClarityModule } from '@clr/angular';
import { HpmsQrCodeGeneratorComponent } from './hpms-qr-code-generator/hpms-qr-code-generator.component';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

@NgModule({
  declarations: [HpmsScannerComponent, HpmsQrCodeGeneratorComponent],
  imports: [NgxKjuaModule, ZXingScannerModule, ClarityModule, CommonModule, TranslateModule],
  exports: [NgxKjuaModule, ZXingScannerModule, HpmsScannerComponent, HpmsQrCodeGeneratorComponent]
})
export class AppHpmsQrCodeModule {}
