import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map, tap } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import { InventoryTypeConstant } from '../constants/inventory-type.constant';
import { InventoryType } from '../model/inventory-type.model';

@Injectable()
export class InventoryTypeService {
  private _data: InventoryType;
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  save(data: InventoryType) {
    return this.baseService.post(ApiUrl.Inventory.InventoryType.save, data).pipe(
      map(() => {
        this._data = data;
        this.snackBarService.successNotification('Inventory Type', InventoryTypeConstant.message.success.saveInventoryType);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, InventoryTypeConstant.message.error.saveInventoryTypeError);
      })
    );
  }
  getAll(): Observable<InventoryType[]> {
    return this.baseService.get<InventoryType[]>(ApiUrl.Inventory.InventoryType.all).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, InventoryTypeConstant.message.error.allInventoryTypeFetchError);
      })
    );
  }
  get(id): Observable<InventoryType> {
    if (this._data) {
      return of(this._data);
    }
    const url = ApiUrl.Inventory.InventoryType.get + id;
    return this.baseService.get<InventoryType>(url).pipe(
      tap(response => (this._data = response)),
      catchError(err => {
        return this.helperService.catchHttpError(err, InventoryTypeConstant.message.error.allInventoryTypeFetchError);
      })
    );
  }
  delete(id) {
    const url = ApiUrl.Inventory.InventoryType.delete + id;
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification('Inventory Type', InventoryTypeConstant.message.success.inventoryTypeDeleteSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, InventoryTypeConstant.message.error.InventoryTypeDeleteError);
      })
    );
  }

  getGridSettings() {
    return this.baseService.getJson(ApiUrl.inventoryGridSettings).pipe(
      map((resposne: any) => {
        return resposne?.viewInventoryType.columnConfig;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
}
