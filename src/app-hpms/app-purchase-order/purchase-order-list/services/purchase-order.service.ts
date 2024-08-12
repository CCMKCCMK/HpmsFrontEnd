import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map, tap } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import { PurchaseOrderMasterConstant } from '../constants/purchase-order-master.constant';
import { PurchaseOrderMaster } from '../model/purchase-order-master.model';
import { PurchaseOrderDetails } from '../model/purchase-order-details.model';
import { UntypedFormArray, UntypedFormBuilder, Validators } from '@angular/forms';
import { QueryFilterAttribute } from 'app-hpms/constants/App.Enums';
import { PurchaseGstReport } from '../model/purchase-gst-report.model';
@Injectable()
export class PurchaseOrderService {
  private _data: PurchaseOrderMaster;
  constructor(
    private formBuilder: UntypedFormBuilder,
    private baseService: BaseService,
    private snackBarService: SnackBarService,
    private helperService: HelperService
  ) {}
  save(data: PurchaseOrderMaster) {
    return this.baseService.post(ApiUrl.PurchaseOrder.PurchaseOrderMaster.save, data).pipe(
      map(poId => {
        this._data = data;
        this.snackBarService.successNotification('Purchase Order', PurchaseOrderMasterConstant.message.success.save);
        return poId;
      }),
      catchError(error => {
        const message = error?.error && error?.error?.message ? error.error.message : PurchaseOrderMasterConstant.message.error.saveError;
        this.snackBarService.errorNotification('Purchase Order', message);
        throw new Error(message);
      })
    );
  }

  saveDetail(data: PurchaseOrderDetails) {
    return this.baseService.post(ApiUrl.PurchaseOrder.PurchaseOrderDetails.saveDetail, data).pipe(
      map(data => {
        this.snackBarService.successNotification('Purchase Order Details', PurchaseOrderMasterConstant.message.success.save);
        return data;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, PurchaseOrderMasterConstant.message.error.saveError);
      })
    );
  }
  getAll(queryFilter?: QueryFilterAttribute, value?: string): Observable<PurchaseOrderMaster[]> {
    const filter = queryFilter || QueryFilterAttribute.none;
    let url = ApiUrl.PurchaseOrder.PurchaseOrderMaster.all.replace('{filterBy}', filter.toString());
    url = url + value;
    return this.baseService.get<PurchaseOrderMaster[]>(url).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, PurchaseOrderMasterConstant.message.error.allFetchError);
      })
    );
  }

  getItemsForReceipt(date: string): Observable<PurchaseOrderMaster[]> {
    const uri = ApiUrl.PurchaseOrder.PurchaseOrderMaster.getItemsForReceipt + date;
    return this.baseService.get<PurchaseOrderMaster[]>(uri).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, PurchaseOrderMasterConstant.message.error.allFetchError);
      })
    );
  }
  getPurchaseGstReportByDate(date: string, toDate: string): Observable<PurchaseGstReport[]> {
    const uri = ApiUrl.PurchaseOrder.PurchaseOrderMaster.purchaseReport + date + '/' + toDate;
    return this.baseService.get<PurchaseGstReport[]>(uri).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, PurchaseOrderMasterConstant.message.error.allFetchError);
      })
    );
  }
  getAllDetails(poId: number): Observable<PurchaseOrderDetails[]> {
    const uri = ApiUrl.PurchaseOrder.PurchaseOrderDetails.all + poId;
    return this.baseService.get<PurchaseOrderDetails[]>(uri);
  }

  getAllDetailsForReceipts(poId: number): Observable<PurchaseOrderDetails[]> {
    const uri = ApiUrl.PurchaseOrder.PurchaseOrderDetails.getDetailsForReceipts + poId;
    return this.baseService.get<PurchaseOrderDetails[]>(uri);
  }
  get(id): Observable<PurchaseOrderMaster> {
    if (this._data) {
      return of(this._data);
    }
    const url = ApiUrl.PurchaseOrder.PurchaseOrderMaster.get + id;
    return this.baseService.get<PurchaseOrderMaster>(url).pipe(
      tap(response => (this._data = response)),
      catchError(err => {
        return this.helperService.catchHttpError(err, PurchaseOrderMasterConstant.message.error.allFetchError);
      })
    );
  }
  getDetailsByMedicineName(medicineName: string): Observable<PurchaseOrderDetails[]> {
    const uri = ApiUrl.PurchaseOrder.PurchaseOrderDetails.allByMedicineName + medicineName;
    return this.baseService.get<PurchaseOrderDetails[]>(uri).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, PurchaseOrderMasterConstant.message.error.allDetailsFetchError);
      })
    );
  }

  delete(id) {
    const url = ApiUrl.PurchaseOrder.PurchaseOrderMaster.delete + id;
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification('Purchase Order', PurchaseOrderMasterConstant.message.success.deleteSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, PurchaseOrderMasterConstant.message.error.deleteError);
      })
    );
  }
  deleteDetails(id) {
    const url = ApiUrl.PurchaseOrder.PurchaseOrderDetails.delete + id;
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification('Purchase Order', PurchaseOrderMasterConstant.message.success.deleteSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, PurchaseOrderMasterConstant.message.error.deleteError);
      })
    );
  }
  getPurchaseGstReportGridSettings() {
    return this.baseService.getJson<any>(ApiUrl.reportGridSettings).pipe(
      map(response => {
        return response?.purchaseGstReportGrid;
      })
    );
  }
  getStockCountInfo(medicineName: string): Observable<string[]> {
    return this.baseService.get(ApiUrl.stockCountInfo + medicineName);
  }
  getPurchaseOrderMasterGridSettings() {
    return this.baseService.getJson(ApiUrl.masterDataGridSettings).pipe(
      map((response: any) => {
        return response?.viewPoMaster.columnConfig;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
  getPurchaseOrderDetailsGridSettings() {
    return this.baseService.getJson(ApiUrl.masterDataGridSettings).pipe(
      map((response: any) => {
        return response?.viewPoDetails.columnConfig;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
  addPoDetailsRow(purchaseOrderDetailFormArray: UntypedFormArray) {
    purchaseOrderDetailFormArray.push(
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
