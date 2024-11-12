import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map, tap } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import { InventoryConstant } from '../constants/inventory.constant';
import { InventoryManagement } from '../model/inventory-management.model';
import { FileHelperService } from '@shared/services/file-helper.service';

@Injectable()
export class InventoryManagementService {
  private _data: InventoryManagement;
  constructor(
    private baseService: BaseService,
    private snackBarService: SnackBarService,
    private helperService: HelperService,
    private fileHelperService: FileHelperService
  ) {}
  save(data: InventoryManagement) {
    return this.baseService.post(ApiUrl.Inventory.Inventory.save, data).pipe(
      map(() => {
        this._data = data;
        this.snackBarService.successNotification('Inventory', InventoryConstant.message.success.saveInventory);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, InventoryConstant.message.error.saveInventoryError);
      })
    );
  }
  getAll(): Observable<InventoryManagement[]> {
    return this.baseService.get<InventoryManagement[]>(ApiUrl.Inventory.Inventory.all).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, InventoryConstant.message.error.allInventoryFetchError);
      })
    );
  }
  get(id): Observable<InventoryManagement> {
    if (id === 0) {
      return of(<InventoryManagement>{});
    }
    if (this._data) {
      return of(this._data);
    }
    const url = ApiUrl.Inventory.Inventory.get + id;
    return this.baseService.get<InventoryManagement>(url).pipe(
      tap(response => (this._data = response)),
      catchError(err => {
        return this.helperService.catchHttpError(err, InventoryConstant.message.error.allInventoryFetchError);
      })
    );
  }
  delete(id) {
    const url = ApiUrl.Inventory.Inventory.delete + id;
    return this.baseService.delete(url).pipe(
      map(() => {
        this.snackBarService.successNotification('Inventory', InventoryConstant.message.success.inventoryDeleteSuccessFull);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, InventoryConstant.message.error.InventoryDeleteError);
      })
    );
  }

  getGridSettings() {
    return this.baseService.getJson(ApiUrl.inventoryGridSettings).pipe(
      map((response: any) => {
        return response?.viewInventory.columnConfig;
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
