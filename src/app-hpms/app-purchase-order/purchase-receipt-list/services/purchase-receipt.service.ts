import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map, tap } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import { UntypedFormArray, UntypedFormBuilder, Validators } from '@angular/forms';
import { MedicineToPharmacy } from 'app-hpms/app-purchase-order/purchase-order-list/model/medicine-to-pharmacy.model';
import { PurchaseReceiptMasterConstant } from '../constants/purchase-receipt-master.constant';
import { PurchaseReceiptDetails } from '../model/purchase-receipt-details.model';
import { PurchaseReceiptMaster } from '../model/purchase-receipt-master.model';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
@Injectable()
export class PurchaseReceiptService {
  private _data: PurchaseReceiptMaster;
  constructor(
    private formBuilder: UntypedFormBuilder,
    private baseService: BaseService,
    private snackBarService: SnackBarService,
    private helperService: HelperService
  ) {}
  save(data: PurchaseReceiptMaster) {
    return this.baseService.post(ApiUrl.PurchaseReceipt.PurchaseReceiptMaster.save, data).pipe(
      map(poId => {
        this._data = data;
        this.snackBarService.successNotification('Purchase Receipt', PurchaseReceiptMasterConstant.message.success.save);
        return poId;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, PurchaseReceiptMasterConstant.message.error.saveError);
      })
    );
  }

  saveDetail(data: PurchaseReceiptDetails) {
    return this.baseService.post(ApiUrl.PurchaseReceipt.PurchaseReceiptDetails.saveDetail, data).pipe(
      map(data => {
        this.snackBarService.successNotification('Purchase Receipt Details', PurchaseReceiptMasterConstant.message.success.save);
        return data;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, PurchaseReceiptMasterConstant.message.error.saveError);
      })
    );
  }
  getMoveMedicineQuantity(data: MedicineToPharmacy) {
    return this.baseService.post(ApiUrl.PurchaseReceipt.PurchaseReceiptDetails.getMoveMedicineQuantity, data);
  }
  moveMedicineToPharmacy(data: MedicineToPharmacy) {
    return this.baseService.post(ApiUrl.PurchaseReceipt.PurchaseReceiptDetails.moveMedicineToPharmacy, data).pipe(
      map(() => {
        this.snackBarService.successNotification('Purchase Receipt', PurchaseReceiptMasterConstant.message.success.moveMedicine);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, PurchaseReceiptMasterConstant.message.error.errorMoveMedicine);
      })
    );
  }
  getAll(queryFilter?: QueryFilterAttribute, value?: string): Observable<PurchaseReceiptMaster[]> {
    let url = ApiUrl.PurchaseReceipt.PurchaseReceiptMaster.all + queryFilter;
    url = url + value;
    return this.baseService.get<PurchaseReceiptMaster[]>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, PurchaseReceiptMasterConstant.message.error.allFetchError);
      })
    );
  }
  getPurchaseItemsByDate(date: string): Observable<PurchaseReceiptMaster[]> {
    const uri = ApiUrl.PurchaseReceipt.PurchaseReceiptMaster.purchaseReport + date;
    return this.baseService.get<PurchaseReceiptMaster[]>(uri).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, PurchaseReceiptMasterConstant.message.error.allFetchError);
      })
    );
  }
  getAllDetails(poId: number): Observable<PurchaseReceiptDetails[]> {
    const uri = ApiUrl.PurchaseReceipt.PurchaseReceiptDetails.getReceiptDetails + poId;
    return this.baseService.get<PurchaseReceiptDetails[]>(uri);
  }
  get(id): Observable<PurchaseReceiptMaster> {
    if (this._data) {
      return of(this._data);
    }
    const url = ApiUrl.PurchaseReceipt.PurchaseReceiptMaster.get + id;
    return this.baseService.get<PurchaseReceiptMaster>(url).pipe(
      tap(response => (this._data = response)),
      catchError(err => {
        return this.helperService.catchHttpError(err, PurchaseReceiptMasterConstant.message.error.allFetchError);
      })
    );
  }
  getDetailsByMedicineName(medicineName: string): Observable<PurchaseReceiptDetails[]> {
    const uri = ApiUrl.PurchaseReceipt.PurchaseReceiptDetails.allByMedicineName + medicineName;
    return this.baseService.get<PurchaseReceiptDetails[]>(uri).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, PurchaseReceiptMasterConstant.message.error.allDetailsFetchError);
      })
    );
  }

  deleteDetail(id) {
    const url = ApiUrl.PurchaseReceipt.PurchaseReceiptDetails.delete + id;
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification(
          'Purchase Receipt Details',
          PurchaseReceiptMasterConstant.message.success.deleteSuccessFull
        );
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, PurchaseReceiptMasterConstant.message.error.deleteError);
      })
    );
  }

  delete(id) {
    const url = ApiUrl.PurchaseReceipt.PurchaseReceiptMaster.delete + id;
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification('Purchase Receipt', PurchaseReceiptMasterConstant.message.success.deleteSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, PurchaseReceiptMasterConstant.message.error.deleteError);
      })
    );
  }

  getPurchaseMasterGridSettings() {
    return this.baseService.getJson(ApiUrl.masterDataGridSettings).pipe(
      map((response: any) => {
        return response?.viewPoMaster.columnConfig;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
  getPurchaseReceiptDetailsGridSettings() {
    return this.baseService.getJson(ApiUrl.masterDataGridSettings).pipe(
      map((response: any) => {
        return response?.viewPoDetails.columnConfig;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
  addPoDetailsRow(purchaseReceiptDetailFormArray: UntypedFormArray) {
    purchaseReceiptDetailFormArray.push(
      this.formBuilder.group({
        drugid: [0, [Validators.required]],
        batchno: ['', [Validators.required]],
        drugname: [''],
        orderdate: [''],
        manufacturedate: [''],
        expirydate: ['', [Validators.required]],
        quantity: [0, [Validators.required]],
        unitprice: [0, [Validators.required]],
        conversionfactor: [0, [Validators.required]],
        breakupprice: [0],
        mrp: [0, [Validators.required]],
        rackNumber: ['', [Validators.required]],
        strength: [''],
        dosagepower: [''],
        freecount: [0],
        discountpercent: [0],
        discountvalue: [0],
        totalPrice: [0],
        gstPercent: [0],
        gstValue: [0],
        amount: [0]
      })
    );
  }
}
