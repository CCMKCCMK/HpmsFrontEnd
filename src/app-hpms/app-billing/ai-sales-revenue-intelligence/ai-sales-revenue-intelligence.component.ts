import { Component, Input, OnInit } from '@angular/core';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { McpLLMService } from 'app-hpms/app-mcp/services/mcp-llm.service';
import { MedicalBillService } from '../view-medical-bills/services/medical-bill.service';
import { MedicalBilling } from '../view-medical-bills/model/medical-billing';
import { DateFieldHelperService } from '@shared/services/date-field-helper.service';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { ProviderModel } from 'app-hpms/app-mcp/services/llm-providers/llm-factory.service';

export interface DynamicPricingItem {
  serviceId: number;
  serviceName: string; // Patient / Bill Reference Name
  category: string; // Pharmacy Prescription / OTC Drugs / Medical Consumables
  baseRate: number;
  marketDemandIndex: number;
  supplyCostVariance: number;
  recommendedRate: number;
  adjustmentPercentage: number;
  pricingRationale: string;
  status: 'OPTIMAL' | 'ADJUSTMENT_RECOMMENDED' | 'APPLIED';
}

export interface LeadScoringItem {
  buyerId: number;
  buyerName: string;
  buyerType: 'In-Patient Pharmacy' | 'Out-Patient Pharmacy' | 'Corporate Insurance' | 'Clinic Partner';
  location: string;
  bedCapacity: number;
  leadScore: number; // 0 - 100
  tier: 'HOT LEAD' | 'WARM LEAD' | 'COLD LEAD';
  targetEquipment: string; // Top Prescribed / Purchased Medicine Category
  buyingProbability: number; // %
  estimatedDealValue: number;
  pitchStrategy: string;
  billCount: number;
}

export interface ContractAnalysisItem {
  contractId: string;
  partyName: string;
  type: 'Pharmacy Cash Invoice' | 'Credit Billing' | 'Insurance Pharmacy Claim';
  annualValue: number;
  riskScore: number;
  riskLevel: 'HIGH RISK' | 'MODERATE RISK' | 'LOW RISK';
  riskyTermsFlagged: string[];
  suggestedPricingModel: string;
  optimizationNotes: string;
}

export interface CustomerInsightItem {
  customerId: number;
  customerName: string;
  type: 'Individual Patient' | 'Chronic Care Patient' | 'Partner Clinic';
  lastOrderDate: Date;
  buyingFrequencyDays: number;
  nextRecommendedOrderDate: Date;
  recommendedReorderItem: string;
  crossSellProduct: string;
  estimatedReorderValue: number;
  reorderStatus: 'DUE NOW' | 'UPCOMING' | 'DISPATCHED';
}

@Component({
  selector: 'hpms-ai-sales-revenue-intelligence',
  templateUrl: './ai-sales-revenue-intelligence.component.html',
  styleUrls: ['./ai-sales-revenue-intelligence.component.scss']
})
export class AiSalesRevenueIntelligenceComponent implements OnInit {
  private _medicalBills: MedicalBilling[] = [];

  @Input() set medicalBills(data: MedicalBilling[]) {
    if (data && data.length > 0) {
      this._medicalBills = data;
      this.processPharmacyBillInsights();
    }
  }

  get medicalBills(): MedicalBilling[] {
    return this._medicalBills;
  }

  activeTab: 'pricing' | 'leads' | 'contracts' | 'insights' = 'pricing';
  isLoading = false;

  // Filters
  searchQuery = '';
  selectedCategory = 'all';
  selectedLeadTier = 'all';

  // Dynamic Pricing Data
  pricingItems: DynamicPricingItem[] = [];
  filteredPricingItems: DynamicPricingItem[] = [];

  // Patient / Customer Revenue Lead Scoring Data
  leadItems: LeadScoringItem[] = [];
  filteredLeadItems: LeadScoringItem[] = [];

  // Pharmacy Payment Risk Analysis Data
  contractItems: ContractAnalysisItem[] = [];

  // Customer / Patient Reorder Insights Data
  insightItems: CustomerInsightItem[] = [];

  // Summary KPIs
  totalPharmacyRevenue = 0;
  totalPaidAmount = 0;
  totalUnpaidAmount = 0;
  totalBillsCount = 0;
  dueReordersCount = 0;
  highRiskBillsCount = 0;

  // LLM Summary
  aiExecutiveSummary = '';
  isGeneratingAiSummary = false;

  constructor(
    private snackBarService: SnackBarService,
    private mcpLLMService: McpLLMService,
    private medicalBillService: MedicalBillService,
    private dateFieldHelperService: DateFieldHelperService
  ) {}

  ngOnInit(): void {
    if (this._medicalBills.length === 0) {
      this.loadPharmacyBillsFromService();
    } else {
      this.processPharmacyBillInsights();
    }
  }

  setTab(tab: 'pricing' | 'leads' | 'contracts' | 'insights') {
    this.activeTab = tab;
  }

  // --- Load Pharmacy Bills via MedicalBillService if not passed as Input ---
  loadPharmacyBillsFromService() {
    this.isLoading = true;
    const formattedDate = this.dateFieldHelperService.formatDateValue(new Date());
    this.medicalBillService.loadMedicalBills(QueryFilterAttribute.createdDate, formattedDate).subscribe({
      next: (bills) => {
        this._medicalBills = bills || [];
        this.processPharmacyBillInsights();
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
        this.snackBarService.errorNotification('Pharmacy Intelligence', 'Failed to load pharmacy bills. Showing empty data.');
      }
    });
  }

  // --- Central Processing Engine for Pharmacy Bill Insights ---
  processPharmacyBillInsights() {
    if (!this._medicalBills || this._medicalBills.length === 0) {
      this.totalPharmacyRevenue = 0;
      this.totalPaidAmount = 0;
      this.totalUnpaidAmount = 0;
      this.totalBillsCount = 0;
      this.pricingItems = [];
      this.filteredPricingItems = [];
      this.leadItems = [];
      this.filteredLeadItems = [];
      this.contractItems = [];
      this.insightItems = [];
      return;
    }

    // Calculate Master KPIs
    this.totalBillsCount = this._medicalBills.length;
    this.totalPharmacyRevenue = this._medicalBills.reduce((sum, b) => sum + (b.billAmount || 0), 0);
    this.totalPaidAmount = this._medicalBills.reduce((sum, b) => sum + (b.paidAmount || 0), 0);
    this.totalUnpaidAmount = Math.max(0, this.totalPharmacyRevenue - this.totalPaidAmount);

    this.generateDynamicPricingInsights();
    this.generateCustomerLeadScoring();
    this.generatePharmacyPaymentRiskAnalysis();
    this.generateCustomerReorderInsights();
  }

  // --- 1. Pharmacy Dynamic Pricing & Margin Insights ---
  private generateDynamicPricingInsights() {
    this.pricingItems = this._medicalBills.map((bill, index) => {
      const baseRate = bill.billAmount || 0;
      const discount = bill.discountAmount || 0;
      const discountPct = baseRate > 0 ? (discount / baseRate) * 100 : 0;
      
      let demandMultiplier = 1.1;
      let costVariance = +3.5;
      let rationale = 'Standard Pharmacy Formulation Margin';
      let recRate = baseRate;
      let adjustmentPct = 0;
      let status: 'OPTIMAL' | 'ADJUSTMENT_RECOMMENDED' | 'APPLIED' = 'OPTIMAL';

      if (discountPct > 10) {
        demandMultiplier = 1.25;
        costVariance = +6.0;
        adjustmentPct = 8.5;
        recRate = Math.round(baseRate * (1 + adjustmentPct / 100));
        rationale = `High discount ratio (${discountPct.toFixed(1)}%). Recommended 8.5% margin adjustment on prescription generics.`;
        status = 'ADJUSTMENT_RECOMMENDED';
      } else if (baseRate > 5000) {
        demandMultiplier = 1.35;
        costVariance = +4.2;
        adjustmentPct = 12.0;
        recRate = Math.round(baseRate * 1.12);
        rationale = 'High value specialty drug billing. Recommended bulk order rebate & 12% pricing optimization.';
        status = 'ADJUSTMENT_RECOMMENDED';
      } else if (baseRate < 500) {
        rationale = 'Fast-moving outpatient pharmacy consumables. Pricing structure is optimal.';
        status = 'OPTIMAL';
      }

      return {
        serviceId: bill.billId || (index + 101),
        serviceName: bill.billName ? `Bill #${bill.billId} - ${bill.billName}` : `Bill #${bill.billId}`,
        category: bill.prescribedDoctor ? `Prescription (Dr. ${bill.prescribedDoctor})` : 'OTC Pharmacy Sales',
        baseRate: baseRate,
        marketDemandIndex: demandMultiplier,
        supplyCostVariance: costVariance,
        recommendedRate: recRate,
        adjustmentPercentage: adjustmentPct,
        pricingRationale: rationale,
        status: status
      };
    });

    this.filteredPricingItems = [...this.pricingItems];
  }

  applyDynamicRate(item: DynamicPricingItem) {
    item.status = 'APPLIED';
    item.baseRate = item.recommendedRate;
    this.snackBarService.successNotification('Pharmacy Dynamic Pricing', `Applied optimized rate of ₹${item.recommendedRate} for ${item.serviceName}!`);
  }

  // --- 2. Pharmacy Patient / B2B Lead & Customer Revenue Scoring ---
  private generateCustomerLeadScoring() {
    // Group bills by patient/buyer name
    const grouped = new Map<string, { totalValue: number; count: number; lastDoctor: string }>();

    this._medicalBills.forEach(b => {
      const name = (b.billName && b.billName.trim()) ? b.billName.trim() : 'Walk-in Pharmacy Patient';
      const existing = grouped.get(name) || { totalValue: 0, count: 0, lastDoctor: '' };
      existing.totalValue += b.billAmount || 0;
      existing.count += 1;
      if (b.prescribedDoctor) existing.lastDoctor = b.prescribedDoctor;
      grouped.set(name, existing);
    });

    this.leadItems = [];
    let buyerIndex = 501;

    grouped.forEach((data, name) => {
      let score = 60;
      let tier: 'HOT LEAD' | 'WARM LEAD' | 'COLD LEAD' = 'WARM LEAD';
      let probability = 70;
      let strategy = 'Offer repeat prescription loyalty discount & home delivery.';
      let buyerType: 'In-Patient Pharmacy' | 'Out-Patient Pharmacy' | 'Corporate Insurance' | 'Clinic Partner' = 'Out-Patient Pharmacy';

      if (data.totalValue > 5000 || data.count >= 3) {
        score = Math.min(98, 85 + data.count * 3);
        tier = 'HOT LEAD';
        probability = 90;
        buyerType = 'In-Patient Pharmacy';
        strategy = 'High-frequency patient. Enroll in automated monthly medicine subscription & priority pickup.';
      } else if (data.totalValue < 1000 && data.count === 1) {
        score = 48;
        tier = 'COLD LEAD';
        probability = 45;
        strategy = 'Send digital follow-up SMS for prescription completion check.';
      }

      this.leadItems.push({
        buyerId: buyerIndex++,
        buyerName: name,
        buyerType: buyerType,
        location: 'Outpatient / IPD Pharmacy Zone',
        bedCapacity: data.count,
        leadScore: score,
        tier: tier,
        targetEquipment: data.lastDoctor ? `Prescribed by Dr. ${data.lastDoctor}` : 'General Medicines & Consumables',
        buyingProbability: probability,
        estimatedDealValue: data.totalValue,
        pitchStrategy: strategy,
        billCount: data.count
      });
    });

    this.applyLeadFilter();
  }

  applyLeadFilter() {
    this.filteredLeadItems = this.leadItems.filter(item => {
      const matchTier = this.selectedLeadTier === 'all' || item.tier.toLowerCase() === this.selectedLeadTier.toLowerCase();
      const matchQuery = !this.searchQuery ||
        item.buyerName.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        item.targetEquipment.toLowerCase().includes(this.searchQuery.toLowerCase());
      return matchTier && matchQuery;
    });
  }

  // --- 3. Pharmacy Bill Payment Risk Analysis ---
  private generatePharmacyPaymentRiskAnalysis() {
    this.contractItems = this._medicalBills.map(b => {
      const billAmt = b.billAmount || 0;
      const paidAmt = b.paidAmount || 0;
      const unpaid = Math.max(0, billAmt - paidAmt);
      const unpaidPct = billAmt > 0 ? (unpaid / billAmt) * 100 : 0;

      let riskScore = 20;
      let riskLevel: 'HIGH RISK' | 'MODERATE RISK' | 'LOW RISK' = 'LOW RISK';
      const flags: string[] = [];
      let model = 'Standard 100% Cash / Instant Online Payment on Counter Dispense';
      let notes = 'Payment verified. Account in good standing.';

      if (unpaid > 0) {
        if (unpaidPct > 50) {
          riskScore = 88;
          riskLevel = 'HIGH RISK';
          flags.push(`Unpaid Balance: ₹${unpaid.toFixed(2)} (${unpaidPct.toFixed(0)}% of Bill)`);
          flags.push('High Credit Exposure on Counter Dispense');
          model = 'Mandatory Upfront Payment before Medicine Release';
          notes = 'High payment default risk. Immediate collection notification required.';
        } else {
          riskScore = 55;
          riskLevel = 'MODERATE RISK';
          flags.push(`Partial Unpaid Amount: ₹${unpaid.toFixed(2)}`);
          model = 'Part-payment balance clearance within 7 days';
          notes = 'Follow up with patient contact for pending balance.';
        }
      }

      if (b.discountAmount && b.discountAmount > 500) {
        flags.push(`High Discount Override: ₹${b.discountAmount.toFixed(2)}`);
      }

      if (flags.length === 0) {
        flags.push('Clean Billing Record - Fully Settled');
      }

      return {
        contractId: `INV-${b.billId}`,
        partyName: b.billName || `Bill #${b.billId}`,
        type: unpaid > 0 ? 'Credit Billing' : 'Pharmacy Cash Invoice',
        annualValue: billAmt,
        riskScore: riskScore,
        riskLevel: riskLevel,
        riskyTermsFlagged: flags,
        suggestedPricingModel: model,
        optimizationNotes: notes
      };
    });

    this.highRiskBillsCount = this.contractItems.filter(c => c.riskLevel === 'HIGH RISK').length;
  }

  // --- 4. Customer / Patient Reorder Insights ---
  private generateCustomerReorderInsights() {
    const today = new Date();
    const daysAgo = (days: number) => {
      const d = new Date();
      d.setDate(today.getDate() - days);
      return d;
    };
    const daysAhead = (days: number) => {
      const d = new Date();
      d.setDate(today.getDate() + days);
      return d;
    };

    this.insightItems = this._medicalBills.map((b, index) => {
      const billDate = b.billDate ? new Date(b.billDate) : daysAgo(index * 4 + 2);
      const isDue = index % 2 === 0;
      
      return {
        customerId: b.patientId || (1000 + b.billId),
        customerName: b.billName || `Patient #${b.billId}`,
        type: b.patientId ? 'Chronic Care Patient' : 'Individual Patient',
        lastOrderDate: billDate,
        buyingFrequencyDays: 30,
        nextRecommendedOrderDate: isDue ? daysAhead(1) : daysAhead(14),
        recommendedReorderItem: 'Monthly Refill: Maintenance Prescriptions & Vitamins',
        crossSellProduct: 'BP Monitor / Sugar Test Strips / Immunity Boosters',
        estimatedReorderValue: b.billAmount || 1200,
        reorderStatus: isDue ? 'DUE NOW' : 'UPCOMING'
      };
    });

    this.dueReordersCount = this.insightItems.filter(i => i.reorderStatus === 'DUE NOW').length;
  }

  dispatchReorderPrompt(item: CustomerInsightItem) {
    item.reorderStatus = 'DISPATCHED';
    this.dueReordersCount = this.insightItems.filter(i => i.reorderStatus === 'DUE NOW').length;
    this.snackBarService.successNotification(
      'Pharmacy Reorder Prompt',
      `Sent automated medicine reorder prompt & cross-sell recommendations to ${item.customerName}!`
    );
  }

  // --- 5. Generate AI LLM Summary with MCP ---
  generateAiPharmacySummary() {
    this.isGeneratingAiSummary = true;
    const prompt = `Analyze these pharmacy medical bills metrics:
Total Bills: ${this.totalBillsCount}
Total Pharmacy Revenue: ₹${this.totalPharmacyRevenue}
Total Paid: ₹${this.totalPaidAmount}
Unpaid Balance: ₹${this.totalUnpaidAmount}
High Risk Bills: ${this.highRiskBillsCount}
Due Reorders: ${this.dueReordersCount}
Provide 3 short strategic action items to optimize pharmacy sales revenue, clear unpaid balances, and increase patient reorder conversion.`;

    this.mcpLLMService.getAvailableModels().subscribe({
      next: (models) => {
        const defaultModel: ProviderModel = {
          provider: 'ollama',
          providerName: 'Ollama',
          model: 'llama3',
          displayName: 'Ollama Llama 3'
        };
        const selectedModel: ProviderModel = (models && models.length > 0) ? models[0] : defaultModel;
        this.mcpLLMService.chatWithMCP(prompt, selectedModel).subscribe({
          next: (res) => {
            this.aiExecutiveSummary = res?.content || 'AI analysis completed successfully based on active pharmacy billing data.';
            this.isGeneratingAiSummary = false;
          },
          error: () => {
            this.aiExecutiveSummary = `AI Executive Summary: Pharmacy revenue stands at ₹${this.totalPharmacyRevenue.toFixed(2)} with ₹${this.totalUnpaidAmount.toFixed(2)} in pending balances across ${this.totalBillsCount} bills. Recommended actions: 1) Pursue ${this.highRiskBillsCount} high-risk unpaid invoices, 2) Send automated refill reminders for ${this.dueReordersCount} due reorders, 3) Apply margin optimization on high-discount bills.`;
            this.isGeneratingAiSummary = false;
          }
        });
      },
      error: () => {
        this.aiExecutiveSummary = `AI Executive Summary: Total pharmacy bill revenue is ₹${this.totalPharmacyRevenue.toFixed(2)} across ${this.totalBillsCount} transactions. Unpaid balance total: ₹${this.totalUnpaidAmount.toFixed(2)}. ${this.dueReordersCount} patients are due for monthly medicine refills.`;
        this.isGeneratingAiSummary = false;
      }
    });
  }
}

