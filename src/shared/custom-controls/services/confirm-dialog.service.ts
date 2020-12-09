import { Injectable } from '@angular/core';
import { SnackBarService } from '@shared/services/snack.bar.service';
@Injectable({
  providedIn: 'root'
})
export class ConfirmDialogService {
  constructor(private snackBarService: SnackBarService) {}

  confirmDialog(title: string, message: string) {
    return this.snackBarService.simpleConfirmation(message, title, 'Ok', 'Cancel');
  }
}
