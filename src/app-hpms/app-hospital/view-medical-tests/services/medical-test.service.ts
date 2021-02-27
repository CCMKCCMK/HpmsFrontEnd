import { Injectable } from '@angular/core';
import { BaseService } from '@shared/services/base.service';
import { SnackBarService } from '@shared/services/snack.bar.service';
import { HelperService } from '@shared/services/helper.service';
import { ApiUrl } from 'app-hpms/constants/api.url.constant';
import { catchError, map, tap } from 'rxjs/operators';

import { LabMedicalTests } from '../model/lab-medical-tests';
import { MedicalTestConstants } from '../constants/medical-test-constants';
import { Observable, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class MedicalTestService {
  private _allTests: any[] = [];
  constructor(private baseService: BaseService, private snackBarService: SnackBarService, private helperService: HelperService) {}
  saveMedicalTest(data: LabMedicalTests) {
    return this.baseService.post(ApiUrl.saveMedicalTest, data).pipe(
      tap(() => {
        this.snackBarService.successNotification('Medical Test', MedicalTestConstants.message.success.savedMessage);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, MedicalTestConstants.message.error.saveError);
      })
    );
  }
  loadAllMedicalTest(): Observable<LabMedicalTests[]> {
    return this.baseService.get<LabMedicalTests[]>(ApiUrl.getAllMedicalTest).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, MedicalTestConstants.message.error.listError);
      })
    );
  }

  loadAllMedicalTestDdl() {
    if (this._allTests && this._allTests.length > 0) {
      return of(this._allTests);
    }
    return this.loadAllMedicalTest().pipe(
      map(response => {
        const tests = response;
        const testList = [];
        tests.forEach(element => {
          const drugItem = { id: 0, text: '', sellingPrice: 0 };
          drugItem['id'] = element.testId;
          drugItem['sellingPrice'] = element.sellingPrice;
          drugItem['text'] = element.testName;
          testList.push(drugItem);
        });
        this._allTests = testList;
        return testList;
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, MedicalTestConstants.message.error.listError);
      })
    );
  }
  deleteMedicalTest(id) {
    return this.baseService.delete(ApiUrl.deleteMedicalTest + id).pipe(
      map(() => {
        this.snackBarService.successNotification('Medical Test', MedicalTestConstants.message.success.deleteMessage);
      }),
      catchError(err => {
        return this.helperService.catchHttpError(err, MedicalTestConstants.message.error.deleteError);
      })
    );
  }
  getGridSettings() {
    return this.baseService.getJson(ApiUrl.gridSettings).pipe(
      catchError(err => {
        return this.helperService.catchHttpError(err, '');
      })
    );
  }
}
