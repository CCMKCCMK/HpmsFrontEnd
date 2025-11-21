import { Injectable } from '@angular/core';
import { TaxCalculatorResponse } from '../model/tax-calculator-response.model';
import { DateFieldHelperService } from '@shared/services/date-field-helper.service';

@Injectable({ providedIn: 'root' })
export class BaseTaxCalculatorService {
  constructor(private dateFieldHelperService: DateFieldHelperService) {}
  calculateTax(sellingPrice: number, cgstPercent: number, sgstPercet: number): TaxCalculatorResponse {
    //GST Amount = Original Cost – (Original Cost * (100 / (100 + GST % )) )
    //Net Price = Original Cost – GST Amount
    let gstPercentage = cgstPercent + sgstPercet;
    let gstDedutionPercentage = 100 / (100 + gstPercentage);
    let priceWithoutGst = sellingPrice * gstDedutionPercentage;
    let netGstTax = sellingPrice - priceWithoutGst;
    // const taxtAmount = netGstTax;
    // priceWithoutGst = priceWithoutGst;
    const totalAmount = this.dateFieldHelperService.formatFixedPoint(priceWithoutGst + netGstTax);
    return { priceWithoutGst: priceWithoutGst, taxtAmount: netGstTax, totalAmountWithTax: totalAmount };
  }
}
