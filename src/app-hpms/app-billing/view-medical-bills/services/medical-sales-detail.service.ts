import { Injectable } from '@angular/core';
import { MedicalBilling } from '../model/medical-billing';
@Injectable()
export class MedicalSalesDetailService {
  private data: MedicalBilling = <MedicalBilling>{};
  set medicalBillDetails(value: MedicalBilling) {
    this.data = value;
  }
  get medicalBillDetails(): MedicalBilling {
    return this.data;
  }
}
