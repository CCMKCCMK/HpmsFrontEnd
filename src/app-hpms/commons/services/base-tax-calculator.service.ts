import { Injectable } from '@angular/core';
import { TaxCalculatorResponse } from '../model/tax-calculator-response.model';

@Injectable({ providedIn: 'root' })
export class BaseTaxCalculatorService {
  calculateTax(sellingPrice: number, cgstPercent: number, sgstPercet: number): TaxCalculatorResponse {
    //GST Amount = Original Cost – (Original Cost * (100 / (100 + GST % )) )
    //Net Price = Original Cost – GST Amount
    let gstPercentage = cgstPercent + sgstPercet;
    let gstDedutionPercentage = 100 / (100 + gstPercentage);
    let priceWithoutGst = sellingPrice * gstDedutionPercentage;
    let netGstTax = sellingPrice - priceWithoutGst;
    const taxtAmount = Math.round(netGstTax);
    priceWithoutGst = Math.round(priceWithoutGst);
    const totalAmount = priceWithoutGst + taxtAmount;
    return { priceWithoutGst: priceWithoutGst, taxtAmount: taxtAmount, totalAmountWithTax: totalAmount };
  }
}
