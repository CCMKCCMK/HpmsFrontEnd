import { Component, OnInit } from '@angular/core';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { McpLLMService } from 'app-hpms/app-mcp/services/mcp-llm.service';

export interface DemandForecastItem {
  itemId: number;
  itemName: string;
  category: string;
  currentStock: number;
  avgMonthlyUsage: number;
  seasonalSurgeFactor: number;
  predictedDemand: number;
  recommendedOrderQty: number;
  unitPrice: number;
  estimatedCost: number;
  surgeReason: string;
}

export interface SmartVendorItem {
  vendorId: number;
  vendorName: string;
  reliabilityScore: number;
  avgLeadTimeDays: number;
  priceRating: string;
  qualityScore: number;
  aiRank: number;
  recommendedFor: string;
  contactPerson: string;
  phone: string;
}

export interface ReorderAlertItem {
  itemId: number;
  itemName: string;
  category: string;
  currentStock: number;
  minThreshold: number;
  suggestedReorderQty: number;
  suggestedVendor: string;
  unitPrice: number;
  estimatedTotal: number;
  autoReorderStatus: 'PENDING' | 'REORDERED' | 'DISPATCHED';
}

export interface ExpiryRiskItem {
  batchId: string;
  itemName: string;
  category: string;
  unitPrice: number;
  stockQty: number;
  expiryDate: Date;
  daysRemaining: number;
  riskLevel: 'HIGH' | 'MEDIUM' | 'SAFE';
  totalValueAtRisk: number;
  actionRecommendation: string;
}

@Component({
  selector: 'hpms-ai-supply-chain-intelligence',
  templateUrl: './ai-supply-chain-intelligence.component.html',
  styleUrls: ['./ai-supply-chain-intelligence.component.scss']
})
export class AiSupplyChainIntelligenceComponent implements OnInit {
  activeTab: 'demand' | 'vendors' | 'reorder' | 'expiry' = 'demand';

  // Filters
  selectedSeason = 'monsoon';
  selectedCategory = 'all';
  filterQuery = '';

  // Demand Forecasting Data
  forecastItems: DemandForecastItem[] = [];
  filteredForecastItems: DemandForecastItem[] = [];

  // Smart Vendor Selection Data
  vendorItems: SmartVendorItem[] = [];

  // Automated Reordering Data
  reorderAlerts: ReorderAlertItem[] = [];

  // Expiry & Waste Reduction Data
  expiryItems: ExpiryRiskItem[] = [];
  filteredExpiryItems: ExpiryRiskItem[] = [];

  totalValueAtRisk = 0;
  highRiskCount = 0;
  pendingReorderCount = 0;

  constructor(
    private snackBarService: SnackBarService,
    private mcpLLMService: McpLLMService
  ) {}

  ngOnInit(): void {
    this.loadDemandForecastData();
    this.loadVendorIntelligence();
    this.loadReorderAlerts();
    this.loadExpiryWasteData();
  }

  setTab(tab: 'demand' | 'vendors' | 'reorder' | 'expiry') {
    this.activeTab = tab;
  }

  // --- 1. Demand Forecasting ---
  loadDemandForecastData() {
    let surgeMultiplier = 1.45;
    let surgeText = 'Monsoon Viral & Fever Surge (+45% spike)';

    if (this.selectedSeason === 'winter') {
      surgeMultiplier = 1.35;
      surgeText = 'Winter Respiratory & Cold Surge (+35% spike)';
    } else if (this.selectedSeason === 'summer') {
      surgeMultiplier = 1.5;
      surgeText = 'Summer Dehydration & Gastroenteritis (+50% spike)';
    }

    this.forecastItems = [
      {
        itemId: 101,
        itemName: 'Paracetamol 650mg Tablets',
        category: 'Medicines',
        currentStock: 450,
        avgMonthlyUsage: 1200,
        seasonalSurgeFactor: surgeMultiplier,
        predictedDemand: Math.round(1200 * surgeMultiplier),
        recommendedOrderQty: Math.round(1200 * surgeMultiplier) - 450,
        unitPrice: 2.5,
        estimatedCost: (Math.round(1200 * surgeMultiplier) - 450) * 2.5,
        surgeReason: surgeText
      },
      {
        itemId: 102,
        itemName: 'ORS Rehydration Solution 21.8g',
        category: 'Consumables',
        currentStock: 200,
        avgMonthlyUsage: 800,
        seasonalSurgeFactor: surgeMultiplier + 0.15,
        predictedDemand: Math.round(800 * (surgeMultiplier + 0.15)),
        recommendedOrderQty: Math.round(800 * (surgeMultiplier + 0.15)) - 200,
        unitPrice: 18.0,
        estimatedCost: (Math.round(800 * (surgeMultiplier + 0.15)) - 200) * 18.0,
        surgeReason: 'Dehydration & Gastro Inpatient Demand'
      },
      {
        itemId: 103,
        itemName: 'Amoxicillin + Clavulanate 625mg',
        category: 'Medicines',
        currentStock: 180,
        avgMonthlyUsage: 500,
        seasonalSurgeFactor: 1.3,
        predictedDemand: 650,
        recommendedOrderQty: 470,
        unitPrice: 14.5,
        estimatedCost: 470 * 14.5,
        surgeReason: 'Bacterial Superinfection Risk'
      },
      {
        itemId: 104,
        itemName: 'Normal Saline 0.9% IV Infusion 500ml',
        category: 'Consumables',
        currentStock: 120,
        avgMonthlyUsage: 900,
        seasonalSurgeFactor: 1.55,
        predictedDemand: 1395,
        recommendedOrderQty: 1275,
        unitPrice: 42.0,
        estimatedCost: 1275 * 42.0,
        surgeReason: 'IPD IV Hydration Protocol Spike'
      },
      {
        itemId: 105,
        itemName: 'Pantoprazole 40mg Injection',
        category: 'Medicines',
        currentStock: 90,
        avgMonthlyUsage: 400,
        seasonalSurgeFactor: 1.25,
        predictedDemand: 500,
        recommendedOrderQty: 410,
        unitPrice: 38.0,
        estimatedCost: 410 * 38.0,
        surgeReason: 'Prophylactic Stress Ulcer Care'
      }
    ];

    this.applyForecastFilter();
  }

  onSeasonChange() {
    this.loadDemandForecastData();
    this.snackBarService.infoNotification('Demand Forecasting', `Re-calculated demand forecast for ${this.selectedSeason.toUpperCase()} season!`);
  }

  applyForecastFilter() {
    this.filteredForecastItems = this.forecastItems.filter(item => {
      const matchCat = this.selectedCategory === 'all' || item.category.toLowerCase() === this.selectedCategory.toLowerCase();
      const matchQuery = !this.filterQuery || item.itemName.toLowerCase().includes(this.filterQuery.toLowerCase());
      return matchCat && matchQuery;
    });
  }

  // --- 2. Smart Supplier Selection ---
  loadVendorIntelligence() {
    this.vendorItems = [
      {
        vendorId: 1,
        vendorName: 'Apex Healthcare & Pharmaceuticals',
        reliabilityScore: 98.4,
        avgLeadTimeDays: 2,
        priceRating: 'Best Value (Bulk 12% Disc)',
        qualityScore: 4.9,
        aiRank: 1,
        recommendedFor: 'Core Antibiotics, Analgesics & Formulations',
        contactPerson: 'Rajesh Kumar',
        phone: '+91 98401 22334'
      },
      {
        vendorId: 2,
        vendorName: 'MedLife Medical Supplies Ltd.',
        reliabilityScore: 94.2,
        avgLeadTimeDays: 3,
        priceRating: 'Competitive',
        qualityScore: 4.7,
        aiRank: 2,
        recommendedFor: 'Surgical Gloves, Syringes & Consumables',
        contactPerson: 'Suresh Menon',
        phone: '+91 97890 55443'
      },
      {
        vendorId: 3,
        vendorName: 'Global Biologics & Infusions',
        reliabilityScore: 89.0,
        avgLeadTimeDays: 5,
        priceRating: 'Standard Pricing',
        qualityScore: 4.5,
        aiRank: 3,
        recommendedFor: 'IV Fluids, Vaccines & Biologicals',
        contactPerson: 'Anita Sharma',
        phone: '+91 99620 11223'
      },
      {
        vendorId: 4,
        vendorName: 'Vanguard Medical Equipment',
        reliabilityScore: 82.5,
        avgLeadTimeDays: 7,
        priceRating: 'Premium',
        qualityScore: 4.2,
        aiRank: 4,
        recommendedFor: 'Diagnostic Cartridges & Special Devices',
        contactPerson: 'Vikram Singh',
        phone: '+91 98410 77889'
      }
    ];
  }

  // --- 3. Automated Reordering ---
  loadReorderAlerts() {
    this.reorderAlerts = [
      {
        itemId: 301,
        itemName: 'Examination Gloves Latex (Box of 100)',
        category: 'Consumables',
        currentStock: 12,
        minThreshold: 50,
        suggestedReorderQty: 100,
        suggestedVendor: 'MedLife Medical Supplies Ltd.',
        unitPrice: 280,
        estimatedTotal: 28000,
        autoReorderStatus: 'PENDING'
      },
      {
        itemId: 302,
        itemName: 'Disposable Syringes 5ml with Needle',
        category: 'Consumables',
        currentStock: 80,
        minThreshold: 300,
        suggestedReorderQty: 500,
        suggestedVendor: 'MedLife Medical Supplies Ltd.',
        unitPrice: 6.5,
        estimatedTotal: 3250,
        autoReorderStatus: 'PENDING'
      },
      {
        itemId: 303,
        itemName: 'IV Cannula 20G Pink Safety',
        category: 'Consumables',
        currentStock: 25,
        minThreshold: 100,
        suggestedReorderQty: 200,
        suggestedVendor: 'Apex Healthcare & Pharmaceuticals',
        unitPrice: 32.0,
        estimatedTotal: 6400,
        autoReorderStatus: 'PENDING'
      },
      {
        itemId: 304,
        itemName: 'Absorbent Cotton Roll 500g',
        category: 'Consumables',
        currentStock: 8,
        minThreshold: 30,
        suggestedReorderQty: 50,
        suggestedVendor: 'MedLife Medical Supplies Ltd.',
        unitPrice: 165.0,
        estimatedTotal: 8250,
        autoReorderStatus: 'PENDING'
      }
    ];

    this.pendingReorderCount = this.reorderAlerts.filter(r => r.autoReorderStatus === 'PENDING').length;
  }

  triggerAutoReorder(item: ReorderAlertItem) {
    item.autoReorderStatus = 'REORDERED';
    this.pendingReorderCount = this.reorderAlerts.filter(r => r.autoReorderStatus === 'PENDING').length;
    this.snackBarService.successNotification(
      'AI Automated Reordering',
      `Auto-drafted PO for ${item.suggestedReorderQty} units of ${item.itemName} with ${item.suggestedVendor}!`
    );
  }

  triggerAllAutoReorders() {
    this.reorderAlerts.forEach(item => {
      if (item.autoReorderStatus === 'PENDING') {
        item.autoReorderStatus = 'REORDERED';
      }
    });
    this.pendingReorderCount = 0;
    this.snackBarService.successNotification(
      'AI Automated Reordering',
      'Bulk AI Reorder POs generated for all low-stock consumables!'
    );
  }

  // --- 4. Waste Reduction & Expiry FEFO Tracking ---
  loadExpiryWasteData() {
    const today = new Date();

    const dateInDays = (days: number) => {
      const d = new Date();
      d.setDate(today.getDate() + days);
      return d;
    };

    this.expiryItems = [
      {
        batchId: 'BATCH-ALB-882',
        itemName: 'Human Albumin 20% Infusion 100ml',
        category: 'Biologics',
        unitPrice: 3400,
        stockQty: 10,
        expiryDate: dateInDays(14),
        daysRemaining: 14,
        riskLevel: 'HIGH',
        totalValueAtRisk: 34000,
        actionRecommendation: 'FEFO URGENT: Prioritize immediate IPD ICU utilization or transfer to sister hospital within 10 days.'
      },
      {
        batchId: 'BATCH-RAB-309',
        itemName: 'Anti-Rabies Vaccine (PCEV) Inj',
        category: 'Vaccines',
        unitPrice: 420,
        stockQty: 20,
        expiryDate: dateInDays(22),
        daysRemaining: 22,
        riskLevel: 'HIGH',
        totalValueAtRisk: 8400,
        actionRecommendation: 'FEFO ALERT: Prioritize OPD bite clinic dispensing before expiration.'
      },
      {
        batchId: 'BATCH-REM-104',
        itemName: 'Remdesivir 100mg Lyophilized Vials',
        category: 'Medicines',
        unitPrice: 1800,
        stockQty: 15,
        expiryDate: dateInDays(45),
        daysRemaining: 45,
        riskLevel: 'MEDIUM',
        totalValueAtRisk: 27000,
        actionRecommendation: 'PROACTIVE ROTATION: Offer 15% discount for acute care wards or re-allocate to high-volume center.'
      },
      {
        batchId: 'BATCH-MRI-502',
        itemName: 'Gadolinium Contrast Agent 15ml',
        category: 'Devices',
        unitPrice: 2200,
        stockQty: 8,
        expiryDate: dateInDays(60),
        daysRemaining: 60,
        riskLevel: 'MEDIUM',
        totalValueAtRisk: 17600,
        actionRecommendation: 'SCHEDULED USE: Direct MRI Radiology Suite to prioritize batch BATCH-MRI-502.'
      },
      {
        batchId: 'BATCH-PCM-991',
        itemName: 'Paracetamol IV 100ml Infusion',
        category: 'Medicines',
        unitPrice: 85,
        stockQty: 200,
        expiryDate: dateInDays(180),
        daysRemaining: 180,
        riskLevel: 'SAFE',
        totalValueAtRisk: 17000,
        actionRecommendation: 'SAFE: Normal inventory turnover cycle.'
      }
    ];

    this.filteredExpiryItems = [...this.expiryItems];
    this.highRiskCount = this.expiryItems.filter(i => i.riskLevel === 'HIGH').length;
    this.totalValueAtRisk = this.expiryItems
      .filter(i => i.riskLevel === 'HIGH' || i.riskLevel === 'MEDIUM')
      .reduce((a, b) => a + b.totalValueAtRisk, 0);
  }

  filterExpiryRisk(level: string) {
    if (level === 'ALL') {
      this.filteredExpiryItems = [...this.expiryItems];
    } else {
      this.filteredExpiryItems = this.expiryItems.filter(i => i.riskLevel === level);
    }
  }

  markFefoAction(item: ExpiryRiskItem) {
    this.snackBarService.successNotification('FEFO Action Initiated', `Dispatched FEFO usage alert for Batch ${item.batchId} (${item.itemName})!`);
  }
}
