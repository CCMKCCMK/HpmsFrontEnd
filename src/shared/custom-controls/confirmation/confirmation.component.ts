import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { DialogService } from '@shared/services/snack.bar.service';

@Component({
  selector: 'hpms-confirmation',
  templateUrl: './confirmation.component.html',
  styleUrls: ['./confirmation.component.scss']
})
export class ConfirmationComponent {

  @ViewChild('ok') ok: ElementRef;
  @ViewChild('cancel') cancel: ElementRef;

  title: string;
  message: string;
  showPopup: boolean;

  constructor(private dialogService: DialogService) {
    this.showPopup = false;
    this.dialogService.confirm = this.showConfirmDialog.bind(this);
  }

  onCancelClick($event): void {
    $event.preventDefault();
    this.showPopup = false;
  }

  onOkClick($event): void {
    $event.preventDefault();
    this.showPopup = false;
  }

  private showConfirmDialog(message: string, title: string, okButtonText?: string, cancelButtonText?: string): Promise<boolean> {
    this.title = title;
    this.message = message;
    if (okButtonText) {
      this.ok.nativeElement.innerText = okButtonText;
    }
    if (cancelButtonText) {
      this.cancel.nativeElement.innerText = cancelButtonText;
    }

    return new Promise<boolean>((resolve, reject) => {
      this.showPopup = true;
      this.ok.nativeElement.onclick = () => resolve(true);
      this.cancel.nativeElement.onclick = () => reject(false);
    });
  }

}
