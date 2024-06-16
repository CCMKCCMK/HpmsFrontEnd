import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { HelperService } from '@shared/services/helper.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { PurchaseOrderPayment } from '../model/purchase-order-payment.model';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { Observable } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { GlobalMessageConstants } from 'app-hpms/constants/global-message-constants';
import { FileHelperService } from '@shared/services/file-helper.service';

@Injectable()
export class PurchaseOrderPaymentService {
  constructor(
    private baseService: BaseService,
    private snackBarService: SnackBarService,
    private helperService: HelperService,
    private fileHelperService: FileHelperService
  ) {}
  save(data: PurchaseOrderPayment) {
    return this.baseService.post(ApiUrl.PurchaseReceipt.PurchaseOrderPayments.save, data).pipe(
      map(() => {
        this.snackBarService.successNotification('', GlobalMessageConstants.message.success.saveSuccessFull);
      })
    );
  }
  all(poId: number): Observable<PurchaseOrderPayment[]> {
    const url = ApiUrl.PurchaseReceipt.PurchaseOrderPayments.all + poId;
    return this.baseService.get<PurchaseOrderPayment[]>(url);
  }
  delete(id) {
    return this.baseService.delete(ApiUrl.PurchaseReceipt.PurchaseOrderPayments.delete + id).pipe(
      map(() => {
        this.snackBarService.successNotification('', GlobalMessageConstants.message.success.deleteSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, GlobalMessageConstants.message.error.deleteError);
      })
    );
  }
  getGridSettings() {
    return this.baseService.getJson(ApiUrl.purchaseGridSettings).pipe(
      map((response: any) => {
        return response?.purchasePaymentColumns;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }

  download(filePath: string) {
    this.fileHelperService.downloadFile(ApiUrl.Files.Download, filePath);
  }
}
