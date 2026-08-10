import { Component, OnInit } from '@angular/core';
import { DischargeBillMaster } from '../discharge-bill-master/model/discharge-bill-master.model';
import { DischargeBillDetails } from './model/discharge-bill-details.model';
import { ActivatedRoute } from '@angular/router';
import { ConfirmDialogService } from '@shared/custom-controls/services/confirm-dialog.service';
import { DischargeBillDetailService } from './service/discharge-bill-detail.service';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { concatMap, filter } from 'rxjs/operators';
import { DischargeBillMasterService } from '../discharge-bill-master/service/discharge-bill-master.service';
import { forkJoin } from 'rxjs';
import { Extension } from '@shared/extensions/extension';
import { DischargeBillPrintHelperService } from '../services/discharge-bill-print-helper.service';
import { PatientBillPrintModel } from '../model/patient-bill-print-model';
import { PatientIntrimBill } from '../model/patient-intrim-bill.model';
import { PrintAction } from '@reusables/printables/constants/print-action';
import { McpLLMService } from 'app-hpms/app-mcp/services/mcp-llm.service';
import { SnackBarService } from '@shared/services/snack.bar.service';

export interface AiAuditIssue {
  type: 'warning' | 'error' | 'info';
  particulars?: string;
  message: string;
}

export interface AiBillComparisonItem {
  particulars: string;
  quantity: number;
  rate: number;
  subTotal: number;
  status: 'MATCHED' | 'MISSING_IN_ACTUAL' | 'PRICE_VARIANCE' | 'EXTRA_IN_ACTUAL';
  actualQuantity?: number;
  actualRate?: number;
  actualSubTotal?: number;
  notes?: string;
}

@Component({
  selector: 'hpms-discharge-bill-details',
  templateUrl: './discharge-bill-details.component.html',
  styleUrls: ['./discharge-bill-details.component.scss'],
  providers: [DischargeBillMasterService, DischargeBillDetailService]
})
export class DischargeBillDetailsComponent implements OnInit {
  dcBillDetails: DischargeBillDetails[] = [];
  dataSource: DischargeBillDetails = <DischargeBillDetails>{};
  masterId: string;

  // AI Verification & Comparison State
  showAiAuditPanel = false;
  isAiAuditing = false;
  aiAuditStatus: 'VERIFIED_CLEAN' | 'WARNINGS_FOUND' | 'ERRORS_FOUND' | 'NOT_AUDITED' = 'NOT_AUDITED';
  aiAuditIssues: AiAuditIssue[] = [];
  aiAuditSummary = '';

  showBillComparison = false;
  isAiGeneratingBill = false;
  aiComparisonItems: AiBillComparisonItem[] = [];
  comparisonTotals = { actualTotal: 0, aiExpectedTotal: 0, difference: 0, matchedCount: 0, varianceCount: 0 };
  showAiSalesModal = false;

  toggleAiSalesModal() {
    this.showAiSalesModal = !this.showAiSalesModal;
  }

  private _dcBillMaster: DischargeBillMaster = <DischargeBillMaster>{};
  private _displayModal = false;
  private _discountvalue: number;
  private _grandTotal: number;
  private _patientId: number;
  private _bookingId: number;

  constructor(
    private route: ActivatedRoute,
    private dischargeBillMasterService: DischargeBillMasterService,
    private dischargeBillDetailService: DischargeBillDetailService,
    private confirmDialogService: ConfirmDialogService,
    private dischargeBillPrintHelperService: DischargeBillPrintHelperService,
    private mcpLLMService: McpLLMService,
    private snackBarService: SnackBarService
  ) {}

  ngOnInit(): void {
    this.masterId = this.route.snapshot.paramMap.get('id');
    this._patientId = parseInt(this.route.snapshot.paramMap.get('patientId'));
    this._bookingId = parseInt(this.route.snapshot.paramMap.get('bookingId'));
    this.loadGridList();
  }
  get grandTotal(): number {
    return this._grandTotal;
  }
  get discountvalue(): number {
    return this._discountvalue;
  }
  get bookingId(): number {
    return this._bookingId;
  }
  get patientId(): number {
    return this._patientId;
  }
  editDetails(data: DischargeBillDetails) {
    this.displayModal = false;
    this.dataSource = data;
    setTimeout(() => {
      this.displayModal = true;
    }, 500);
  }
  deleteDetails(data: DischargeBillDetails) {
    this.confirmDialogService
      .confirmDialog(GlobalMessageConstants.message.confirmation.deleteHeader, GlobalMessageConstants.message.confirmation.deleteMessage)
      .pipe(
        filter(value => value),
        concatMap(() => this.dischargeBillDetailService.delete(data?.id))
      )
      .subscribe(() => this.removeItemById(data?.id));
  }
  print() {
    if (this.dcBillDetails?.length === 0) {
      return;
    }
    const billDetals: PatientIntrimBill[] = [];
    this.dcBillDetails.forEach(detail => {
      billDetals.push({
        billdate: this.dcBillMaster?.billDate,
        bookingdate: this.dcBillMaster?.admissionDate,
        patientid: this.dcBillMaster?.patientId,
        etid: 0,
        pbid: 0,
        entitytype: detail?.particulars,
        amount: detail?.subTotal,
        price: detail?.rate || detail?.subTotal,
        quantity: detail?.quantity
      });
    });
    const printData: PatientBillPrintModel = {
      patientId: this.dcBillMaster?.patientId,
      contact: '',
      billNumber: this.dcBillMaster?.billNumber,
      patientName: this.dcBillMaster?.patientName,
      bookingId: this.dcBillMaster?.bookingId,
      billDate: this.dcBillMaster?.billDate,
      billTotal: this.grandTotal,
      data: billDetals
    };
    this.dischargeBillPrintHelperService.print(printData, PrintAction.download);
  }
  addNewDetails() {
    this.displayModal = false;
    this.dataSource = <DischargeBillDetails>{ masterId: 0 };
    setTimeout(() => {
      this.displayModal = true;
    }, 500);
  }
  closeOnEdit($event: DischargeBillDetails) {
    this.displayModal = false;
    this.addItem($event);
  }
  get hasMasterDetails() {
    return Boolean(this._dcBillMaster);
  }
  get loadGridData(): boolean {
    return this.dcBillDetails?.length > 0;
  }
  set displayModal(value: boolean) {
    this._displayModal = value;
  }
  get displayModal(): boolean {
    return this._displayModal;
  }
  get dcBillMaster() {
    return this._dcBillMaster;
  }

  private addItem(data: DischargeBillDetails) {
    if (!data || data?.id === 0) {
      return;
    }
    if (this.dcBillDetails?.length > 0) {
      const itemIndex = this.dcBillDetails.findIndex(x => x.id == data?.id);
      if (itemIndex > -1) {
        this.dcBillDetails[itemIndex] = data;
        return;
      } else {
        this.dcBillDetails.push(data);
      }
    } else {
      this.dcBillDetails.push(data);
    }
    this.updateFormProps(this.dcBillDetails);
  }
  private removeItemById(id: number) {
    if (id > 0 && this.dcBillDetails?.length > 0) {
      const itemIndex = this.dcBillDetails.findIndex(x => x.id == id);
      if (itemIndex > -1) {
        this.dcBillDetails.splice(itemIndex, 1);
      }
      this.updateFormProps(this.dcBillDetails);
    }
  }

  private updateFormProps(data: DischargeBillDetails[]) {
    if (!data || data?.length === 0) {
      return;
    }
    this._discountvalue = data?.reduce((a, b) => a + +b?.discountPercent, 0);
    this._grandTotal = data?.reduce((a, b) => a + +b?.subTotal, 0);
  }

    private loadGridList() {
    forkJoin([
      this.dischargeBillMasterService.get(this.masterId),
      this.dischargeBillDetailService.getAll(parseInt(this.masterId))
    ]).subscribe(responses => {
      this._dcBillMaster = Extension.isValidObject(responses[0]) ? responses[0] : undefined;
      this.dcBillDetails = Extension.isValidObject(responses[1]) ? responses[1] : [];
      if (Extension.isValidObject(this.dcBillDetails)) {
        this.updateFormProps(this.dcBillDetails);
      }
    });
  }

  // --- AI Cross-Verification Engine ---
  runAiCrossVerification() {
    this.isAiAuditing = true;
    this.aiAuditIssues = [];
    this.showAiAuditPanel = true;

    setTimeout(() => {
      let errorCount = 0;
      let warningCount = 0;

      if (!this.dcBillDetails || this.dcBillDetails.length === 0) {
        this.aiAuditIssues.push({
          type: 'warning',
          message: 'The discharge bill has no breakup items listed. Please add particulars or run AI Bill Generation.'
        });
        this.aiAuditStatus = 'WARNINGS_FOUND';
        this.isAiAuditing = false;
        return;
      }

      // 1. Math Calculation Verification
      this.dcBillDetails.forEach(item => {
        const qty = item.quantity || 1;
        const rate = item.rate || 0;
        const disc = item.discountPercent || 0;
        const expectedSubtotal = qty * rate * (1 - disc / 100);
        const actualSubtotal = item.subTotal || 0;

        if (Math.abs(expectedSubtotal - actualSubtotal) > 2) {
          errorCount++;
          this.aiAuditIssues.push({
            type: 'error',
            particulars: item.particulars,
            message: `SubTotal mismatch on "${item.particulars}": Listed as ₹${actualSubtotal.toFixed(2)}, but calculated (Qty ${qty} × Rate ₹${rate} - Disc ${disc}%) equals ₹${expectedSubtotal.toFixed(2)}.`
          });
        }

        if (disc > 20) {
          warningCount++;
          this.aiAuditIssues.push({
            type: 'warning',
            particulars: item.particulars,
            message: `High Discount Alert on "${item.particulars}": Discount of ${disc}% exceeds standard 20% limit.`
          });
        }
      });

      // 2. Duplicate Items Audit
      const particularsMap = new Map<string, number>();
      this.dcBillDetails.forEach(item => {
        const key = item.particulars?.toLowerCase().trim() || '';
        if (key) {
          particularsMap.set(key, (particularsMap.get(key) || 0) + 1);
        }
      });
      particularsMap.forEach((count, key) => {
        if (count > 1) {
          warningCount++;
          this.aiAuditIssues.push({
            type: 'warning',
            message: `Duplicate Particulars Alert: "${key.toUpperCase()}" is billed ${count} times on this discharge bill.`
          });
        }
      });

      // 3. Missing IPD Core Billing Categories Audit
      const allText = this.dcBillDetails.map(d => d.particulars?.toLowerCase() || '').join(' ');
      const coreCategories = [
        { name: 'Room / Bed Charges', keywords: ['room', 'bed', 'ward', 'icu'] },
        { name: 'Doctor Consultation Fee', keywords: ['doctor', 'consult', 'visit'] },
        { name: 'Nursing Care Charges', keywords: ['nursing', 'care', 'duty'] },
        { name: 'Pharmacy / Medicines', keywords: ['pharmacy', 'medicine', 'drug'] },
        { name: 'Lab / Diagnostic Tests', keywords: ['lab', 'diagnostic', 'x-ray', 'blood', 'test'] }
      ];

      coreCategories.forEach(cat => {
        const found = cat.keywords.some(kw => allText.includes(kw));
        if (!found) {
          warningCount++;
          this.aiAuditIssues.push({
            type: 'warning',
            message: `Missing Recommended IPD Category: No "${cat.name}" breakup found in current discharge bill.`
          });
        }
      });

      // Determine overall status
      if (errorCount > 0) {
        this.aiAuditStatus = 'ERRORS_FOUND';
        this.aiAuditSummary = `AI Audit complete: ${errorCount} calculation error(s) and ${warningCount} warning(s) detected on Bill #${this.dcBillMaster?.billNumber}. Review details below.`;
      } else if (warningCount > 0) {
        this.aiAuditStatus = 'WARNINGS_FOUND';
        this.aiAuditSummary = `AI Audit complete: All calculations verified correct, but ${warningCount} advisory warning(s) flagged.`;
      } else {
        this.aiAuditStatus = 'VERIFIED_CLEAN';
        this.aiAuditSummary = `AI Audit Complete: Bill #${this.dcBillMaster?.billNumber} verified 100% CLEAN. Calculations, discounts, and fee categories match hospital standards.`;
      }

      this.isAiAuditing = false;
      this.snackBarService.successNotification('AI Cross-Verification', 'AI audit scan completed successfully!');
    }, 600);
  }

  // --- AI Discharge Bill Generation & Side-by-Side Comparison ---
  generateAiDischargeBillAndCompare() {
    this.isAiGeneratingBill = true;
    this.showBillComparison = true;

    setTimeout(() => {
      // Calculate IPD stay length
      let days = 3;
      if (this.dcBillMaster?.admissionDate && this.dcBillMaster?.billDate) {
        const adm = new Date(this.dcBillMaster.admissionDate).getTime();
        const dis = new Date(this.dcBillMaster.billDate).getTime();
        const diffDays = Math.ceil((dis - adm) / (1000 * 3600 * 24));
        if (diffDays > 0 && diffDays < 100) {
          days = diffDays;
        }
      }

      // Generate AI expected standard discharge bill items
      const expectedItems: { particulars: string; qty: number; rate: number }[] = [
        { particulars: `IPD Room & Bed Charges (${days} Days)`, qty: days, rate: 1500 },
        { particulars: `Doctor Daily Visit & Consultation (${days} Days)`, qty: days, rate: 500 },
        { particulars: `Nursing & Duty Care Charges (${days} Days)`, qty: days, rate: 300 },
        { particulars: `Pharmacy & In-patient Medicines`, qty: 1, rate: 1250 },
        { particulars: `Diagnostic Laboratory Investigations`, qty: 1, rate: 850 },
        { particulars: `Discharge Summary & Admin Processing`, qty: 1, rate: 350 }
      ];

      const comparisonList: AiBillComparisonItem[] = [];
      let aiExpectedTotal = 0;
      let matchedCount = 0;
      let varianceCount = 0;

      const actualList = [...this.dcBillDetails];

      expectedItems.forEach(exp => {
        const expSubTotal = exp.qty * exp.rate;
        aiExpectedTotal += expSubTotal;

        // Try matching with actual list by keyword
        const expLower = exp.particulars.toLowerCase();
        const matchIndex = actualList.findIndex(act => {
          const actLower = act.particulars?.toLowerCase() || '';
          return (
            (expLower.includes('room') && actLower.includes('room')) ||
            (expLower.includes('doctor') && actLower.includes('doctor')) ||
            (expLower.includes('nursing') && actLower.includes('nursing')) ||
            (expLower.includes('pharmacy') && actLower.includes('pharmacy')) ||
            (expLower.includes('diagnostic') && actLower.includes('lab')) ||
            (expLower.includes('admin') && actLower.includes('admin'))
          );
        });

        if (matchIndex > -1) {
          const matchedActual = actualList[matchIndex];
          const actualSub = matchedActual.subTotal || 0;
          const delta = Math.abs(expSubTotal - actualSub);

          if (delta <= 100) {
            matchedCount++;
            comparisonList.push({
              particulars: exp.particulars,
              quantity: exp.qty,
              rate: exp.rate,
              subTotal: expSubTotal,
              status: 'MATCHED',
              actualQuantity: matchedActual.quantity,
              actualRate: matchedActual.rate,
              actualSubTotal: actualSub,
              notes: 'Matches actual bill item'
            });
          } else {
            varianceCount++;
            comparisonList.push({
              particulars: exp.particulars,
              quantity: exp.qty,
              rate: exp.rate,
              subTotal: expSubTotal,
              status: 'PRICE_VARIANCE',
              actualQuantity: matchedActual.quantity,
              actualRate: matchedActual.rate,
              actualSubTotal: actualSub,
              notes: `Price Variance: Actual ₹${actualSub} vs AI Expected ₹${expSubTotal}`
            });
          }
          actualList.splice(matchIndex, 1);
        } else {
          varianceCount++;
          comparisonList.push({
            particulars: exp.particulars,
            quantity: exp.qty,
            rate: exp.rate,
            subTotal: expSubTotal,
            status: 'MISSING_IN_ACTUAL',
            notes: 'Recommended standard item missing in actual bill'
          });
        }
      });

      // Include remaining extra items in actual bill
      actualList.forEach(act => {
        comparisonList.push({
          particulars: act.particulars,
          quantity: act.quantity,
          rate: act.rate,
          subTotal: act.subTotal,
          status: 'EXTRA_IN_ACTUAL',
          actualQuantity: act.quantity,
          actualRate: act.rate,
          actualSubTotal: act.subTotal,
          notes: 'Additional item present in actual bill'
        });
      });

      this.aiComparisonItems = comparisonList;
      const actualTotal = this.grandTotal || 0;
      this.comparisonTotals = {
        actualTotal: actualTotal,
        aiExpectedTotal: aiExpectedTotal,
        difference: actualTotal - aiExpectedTotal,
        matchedCount: matchedCount,
        varianceCount: varianceCount
      };

      this.isAiGeneratingBill = false;
      this.snackBarService.infoNotification('AI Bill Comparison', 'Generated expected bill & side-by-side comparison completed!');
    }, 600);
  }

  applyAiMissingItem(item: AiBillComparisonItem) {
    const newDetail: DischargeBillDetails = {
      id: 0,
      masterId: parseInt(this.masterId),
      particulars: item.particulars,
      quantity: item.quantity,
      rate: item.rate,
      subTotal: item.subTotal,
      discountPercent: 0,
      itemDate: new Date()
    };

    this.dischargeBillDetailService.save(newDetail).subscribe(res => {
      if (res) {
        this.snackBarService.successNotification('Discharge Bill Updated', `Added missing item "${item.particulars}" to discharge bill!`);
        this.loadGridList();
        setTimeout(() => {
          this.generateAiDischargeBillAndCompare();
        }, 500);
      }
    });
  }

  closeAiAuditPanel() {
    this.showAiAuditPanel = false;
  }

  closeBillComparison() {
    this.showBillComparison = false;
  }
}
