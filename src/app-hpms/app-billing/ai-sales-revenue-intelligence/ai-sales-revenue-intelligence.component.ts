import { Component, OnInit } from '@angular/core';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { McpLLMService } from 'app-hpms/app-mcp/services/mcp-llm.service';

export interface DynamicPricingItem {
  serviceId: number;
  serviceName: string;
  category: string; // Elective Service, Non-Urgent Medical Device, Diagnostic Package
  baseRate: number;
  marketDemandIndex: number; // 1.0 = normal, 1.2 = high, 1.4 = peak
  supplyCostVariance: number; // % change in supply costs
  recommendedRate: number;
  adjustmentPercentage: number;
  pricingRationale: string;
  status: 'OPTIMAL' | 'ADJUSTMENT_RECOMMENDED' | 'APPLIED';
}

export interface LeadScoringItem {
  buyerId: number;
  buyerName: string;
  buyerType: 'Hospital' | 'Clinic' | 'Diagnostic Lab' | 'Surgical Center';
  location: string;
  bedCapacity: number;
  leadScore: number; // 0 - 100
  tier: 'HOT LEAD' | 'WARM LEAD' | 'COLD LEAD';
  targetEquipment: string;
  buyingProbability: number; // %
  estimatedDealValue: number;
  pitchStrategy: string;
}

export interface ContractAnalysisItem {
  contractId: string;
  partyName: string;
  type: 'Vendor Supply Agreement' | 'Buyer Equipment Lease' | 'Service Level SLA';
  annualValue: number;
  riskScore: number; // 0 - 100
  riskLevel: 'HIGH RISK' | 'MODERATE RISK' | 'LOW RISK';
  riskyTermsFlagged: string[];
  suggestedPricingModel: string;
  optimizationNotes: string;
}

export interface CustomerInsightItem {
  customerId: number;
  customerName: string;
  type: 'Individual Patient' | 'Partner Clinic';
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
  activeTab: 'pricing' | 'leads' | 'contracts' | 'insights' = 'pricing';

  // Filters
  searchQuery = '';
  selectedCategory = 'all';
  selectedLeadTier = 'all';

  // Dynamic Pricing Data
  pricingItems: DynamicPricingItem[] = [];
  filteredPricingItems: DynamicPricingItem[] = [];

  // Lead Scoring Data
  leadItems: LeadScoringItem[] = [];
  filteredLeadItems: LeadScoringItem[] = [];

  // Contract Analysis Data
  contractItems: ContractAnalysisItem[] = [];

  // Customer Insights Data
  insightItems: CustomerInsightItem[] = [];
  dueReordersCount = 0;
  totalOpportunityPipeline = 0;

  constructor(
    private snackBarService: SnackBarService,
    private mcpLLMService: McpLLMService
  ) {}

  ngOnInit(): void {
    this.loadDynamicPricing();
    this.loadLeadScoring();
    this.loadContractAnalysis();
    this.loadCustomerInsights();
  }

  setTab(tab: 'pricing' | 'leads' | 'contracts' | 'insights') {
    this.activeTab = tab;
  }

  // --- 1. Dynamic Pricing ---
  loadDynamicPricing() {
    this.pricingItems = [
      {
        serviceId: 201,
        serviceName: 'Executive Health Checkup Package (Elective)',
        category: 'Elective Service',
        baseRate: 4500,
        marketDemandIndex: 1.25,
        supplyCostVariance: +5.0,
        recommendedRate: 5200,
        adjustmentPercentage: +15.5,
        pricingRationale: 'High Weekend & New Year Corporate Wellness Demand (+25% peak index)',
        status: 'ADJUSTMENT_RECOMMENDED'
      },
      {
        serviceId: 202,
        serviceName: 'Elective 3D Whole Body MRI Scan (Non-Urgent)',
        category: 'Non-Urgent Device',
        baseRate: 8500,
        marketDemandIndex: 1.18,
        supplyCostVariance: +8.0,
        recommendedRate: 9400,
        adjustmentPercentage: +10.6,
        pricingRationale: 'Increased Helium coolant costs & peak afternoon slot booking demand',
        status: 'ADJUSTMENT_RECOMMENDED'
      },
      {
        serviceId: 203,
        serviceName: 'Cosmetic Dental Laser Whitening Session',
        category: 'Elective Service',
        baseRate: 6000,
        marketDemandIndex: 1.30,
        supplyCostVariance: +3.5,
        recommendedRate: 7100,
        adjustmentPercentage: +18.3,
        pricingRationale: 'High demand during wedding/festival season (+30% demand multiplier)',
        status: 'ADJUSTMENT_RECOMMENDED'
      },
      {
        serviceId: 204,
        serviceName: 'Continuous Glucose Monitor (CGM Sensor Kit)',
        category: 'Non-Urgent Device',
        baseRate: 3800,
        marketDemandIndex: 1.10,
        supplyCostVariance: +2.0,
        recommendedRate: 4150,
        adjustmentPercentage: +9.2,
        pricingRationale: 'Steady outpatient diabetic subscription demand',
        status: 'OPTIMAL'
      }
    ];

    this.filteredPricingItems = [...this.pricingItems];
  }

  applyDynamicRate(item: DynamicPricingItem) {
    item.status = 'APPLIED';
    item.baseRate = item.recommendedRate;
    this.snackBarService.successNotification('Dynamic Pricing', `Applied AI adjusted rate of ₹${item.recommendedRate} for ${item.serviceName}!`);
  }

  // --- 2. Lead Scoring ---
  loadLeadScoring() {
    this.leadItems = [
      {
        buyerId: 501,
        buyerName: 'City Care Specialty Hospital & Trauma Center',
        buyerType: 'Hospital',
        location: 'Metro Region (Sector 4)',
        bedCapacity: 150,
        leadScore: 94,
        tier: 'HOT LEAD',
        targetEquipment: '4D Color Doppler Ultrasound Scanner',
        buyingProbability: 88,
        estimatedDealValue: 2450000,
        pitchStrategy: 'High OB/GYN IPD volume. Pitch 3-year extended warranty & zero-down financing.'
      },
      {
        buyerId: 502,
        buyerName: 'St. Jude Diagnostic & Radiology Lab',
        buyerType: 'Diagnostic Lab',
        location: 'East Wing Medical Zone',
        bedCapacity: 0,
        leadScore: 88,
        tier: 'HOT LEAD',
        targetEquipment: 'Digital Radiography (DR) X-Ray System',
        buyingProbability: 82,
        estimatedDealValue: 1850000,
        pitchStrategy: 'Current X-ray tube >5 yrs old. Emphasize low-dose AI image processing speed.'
      },
      {
        buyerId: 503,
        buyerName: 'Sunrise Multi-Specialty Clinic',
        buyerType: 'Clinic',
        location: 'Suburban North',
        bedCapacity: 30,
        leadScore: 72,
        tier: 'WARM LEAD',
        targetEquipment: 'Multi-Para Patient Monitors (Set of 6)',
        buyingProbability: 65,
        estimatedDealValue: 480000,
        pitchStrategy: 'Expanding ICU bed capacity. Pitch bundle discount with central monitoring station.'
      },
      {
        buyerId: 504,
        buyerName: 'Mercy Surgical Center',
        buyerType: 'Surgical Center',
        location: 'West Medical Hub',
        bedCapacity: 50,
        leadScore: 54,
        tier: 'COLD LEAD',
        targetEquipment: 'Biphasic Defibrillator & Resuscitation Unit',
        buyingProbability: 40,
        estimatedDealValue: 320000,
        pitchStrategy: 'NABL accreditation audit due Q3. Pitch compliance upgrade pack.'
      }
    ];

    this.totalOpportunityPipeline = this.leadItems.reduce((a, b) => a + b.estimatedDealValue, 0);
    this.applyLeadFilter();
  }

  applyLeadFilter() {
    this.filteredLeadItems = this.leadItems.filter(item => {
      const matchTier = this.selectedLeadTier === 'all' || item.tier.toLowerCase() === this.selectedLeadTier.toLowerCase();
      const matchQuery = !this.searchQuery || item.buyerName.toLowerCase().includes(this.searchQuery.toLowerCase()) || item.targetEquipment.toLowerCase().includes(this.searchQuery.toLowerCase());
      return matchTier && matchQuery;
    });
  }

  // --- 3. Contract Risk Analysis ---
  loadContractAnalysis() {
    this.contractItems = [
      {
        contractId: 'CTR-EQUIP-2025-09',
        partyName: 'Vanguard BioMedical Equipment Corp',
        type: 'Buyer Equipment Lease',
        annualValue: 1250000,
        riskScore: 82,
        riskLevel: 'HIGH RISK',
        riskyTermsFlagged: [
          'Uncapped 15% Annual Price Escalation Clause (Clause 4.2)',
          'Automatic 3-Year Renewal Penalty without 90-day prior written notice',
          'Exclusive Maintenance Lockout restricting third-party calibration'
        ],
        suggestedPricingModel: 'Pay-per-procedure revenue share model (₹450/scan) with capped 4% annual indexation',
        optimizationNotes: 'Renegotiate Clause 4.2 before Q3 renewal or migrate to pay-per-use leasing.'
      },
      {
        contractId: 'CTR-SUPPLY-2024-11',
        partyName: 'MedLife Consumables Supply Ltd',
        type: 'Vendor Supply Agreement',
        annualValue: 680000,
        riskScore: 45,
        riskLevel: 'MODERATE RISK',
        riskyTermsFlagged: [
          'Rigid Minimum Monthly Order Volume Penalty (500 units min)',
          'Strict 15-day Net Payment Terms without early settlement discount'
        ],
        suggestedPricingModel: 'Tiered volume discount model (10% discount at 600 units, 2% early pay rebate)',
        optimizationNotes: 'Incorporate 2% early settlement discount for 7-day payment.'
      }
    ];
  }

  // --- 4. Customer Insights & Reorder Recommendations ---
  loadCustomerInsights() {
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

    this.insightItems = [
      {
        customerId: 1001,
        customerName: 'City Care Specialty Hospital',
        type: 'Partner Clinic',
        lastOrderDate: daysAgo(28),
        buyingFrequencyDays: 30,
        nextRecommendedOrderDate: daysAhead(2),
        recommendedReorderItem: 'IV Saline 0.9% 500ml (Carton of 50)',
        crossSellProduct: 'IV Cannula 20G & Extension Tubing Sets',
        estimatedReorderValue: 42000,
        reorderStatus: 'DUE NOW'
      },
      {
        customerId: 1002,
        customerName: 'Mr. Ramesh Sharma (PID #9042)',
        type: 'Individual Patient',
        lastOrderDate: daysAgo(25),
        buyingFrequencyDays: 30,
        nextRecommendedOrderDate: daysAhead(5),
        recommendedReorderItem: 'Amlodipine 5mg + Telmisartan 40mg (Monthly Pack)',
        crossSellProduct: 'Digital BP Monitor Arm Cuff',
        estimatedReorderValue: 850,
        reorderStatus: 'DUE NOW'
      },
      {
        customerId: 1003,
        customerName: 'Sunrise Multi-Specialty Clinic',
        type: 'Partner Clinic',
        lastOrderDate: daysAgo(45),
        buyingFrequencyDays: 60,
        nextRecommendedOrderDate: daysAhead(15),
        recommendedReorderItem: 'Surgical Latex Gloves Powder-Free (10 Boxes)',
        crossSellProduct: 'Antiseptic Chlorhexidine Wash 500ml',
        estimatedReorderValue: 12500,
        reorderStatus: 'UPCOMING'
      }
    ];

    this.dueReordersCount = this.insightItems.filter(i => i.reorderStatus === 'DUE NOW').length;
  }

  dispatchReorderPrompt(item: CustomerInsightItem) {
    item.reorderStatus = 'DISPATCHED';
    this.dueReordersCount = this.insightItems.filter(i => i.reorderStatus === 'DUE NOW').length;
    this.snackBarService.successNotification(
      'AI Customer Reorder',
      `Sent automated reorder notification & cross-sell recommendation to ${item.customerName}!`
    );
  }
}
