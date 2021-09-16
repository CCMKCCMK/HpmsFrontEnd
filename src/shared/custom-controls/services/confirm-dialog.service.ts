import { Injectable } from '@angular/core';
import { TranslateModel } from '@shared/services/model/translate.model';
import { SnackBarService } from '@shared/services/snack.bar.service';
@Injectable({
  providedIn: 'root'
})
export class ConfirmDialogService {
  constructor(private snackBarService: SnackBarService) {}

  confirmDialog(title: string, message: string) {
    return this.snackBarService.simpleConfirmation(message, title, 'Ok', 'Cancel');
  }

  confirmDialogUniversel(title: TranslateModel, message: TranslateModel) {
    return this.snackBarService.simpleConfirmationUniversel(message, title, { key: 'app.buttons.ok' }, { key: 'app.buttons.cancel' });
  }
}
