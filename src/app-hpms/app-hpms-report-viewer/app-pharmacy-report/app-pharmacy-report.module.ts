import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PharmacyPeriodicReportComponent } from './components/pharmacy-periodic-report/pharmacy-periodic-report.component';
import { MedicineExpiryReportComponent } from './components/medicine-expiry-report/medicine-expiry-report.component';
import { MedicineStockReportComponent } from './components/medicine-stock-report/medicine-stock-report.component';
import { PharmacyReportHomeComponent } from './pharmacy-report-home/pharmacy-report-home.component';
import { PharmacyRackReportComponent } from './components/pharmacy-rack-report/pharmacy-rack-report.component';
import { ClarityModule } from '@clr/angular';
import { CustomControlsModule } from '@shared/custom-controls/custom-controls.module';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { PurchaseReportComponent } from './purchase-report/purchase-report.component';
import { SalesReportComponent } from './sales-report/sales-report.component';
@NgModule({
  declarations: [
    PharmacyPeriodicReportComponent,
    MedicineExpiryReportComponent,
    MedicineStockReportComponent,
    PharmacyReportHomeComponent,
    PharmacyRackReportComponent,
    PurchaseReportComponent,
    SalesReportComponent
  ],
  imports: [CommonModule, FormsModule, ClarityModule, CustomControlsModule, TranslateModule]
})
export class AppPharmacyReportModule {}
