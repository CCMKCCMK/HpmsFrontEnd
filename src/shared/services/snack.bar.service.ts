import { Injectable } from '@angular/core';
import { SafeHtml } from '@angular/platform-browser';
import { SnotifyService, SnotifyToastConfig } from 'ng-snotify';
import { ToastNotificationType } from '@shared/models/toast-notification-type';
import { ToastConfig } from '@shared/models/toastconfig.model';
import { SnotifyType } from 'ng-snotify';
import { from, Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { TranslateModel } from './model/translate.model';
import { LanguageService } from './language.service';
@Injectable({
  providedIn: 'root'
})
export class SnackBarService {
  private errorObjects: any = [];
  private toastConfig = new ToastConfig();

  constructor(private dialogService: DialogService, private snotifyService: SnotifyService, private languageService: LanguageService) {}

  public simpleAlert(message: string, title: string): void {
    this.dialogService.alert(message, title);
  }

  public simpleConfirmation(message: string, title: string, okButtonText?: string, cancelButtonText?: string): Observable<boolean> {
    return from(this.dialogService.confirm(message, title, okButtonText, cancelButtonText)).pipe(catchError(() => of(false)));
  }

  public simpleConfirmationUniversel(
    message: TranslateModel,
    title: TranslateModel,
    okButtonText?: TranslateModel,
    cancelButtonText?: TranslateModel
  ): Observable<boolean> {
    const messageVal = this.languageService.translate(message.key, message.params);
    const titleVal = this.languageService.translate(title.key, title.params);
    const okButtonTextVal = !okButtonText || this.languageService.translate(okButtonText.key, okButtonText.params);
    const cancelButtonTextVal = !cancelButtonText || this.languageService.translate(cancelButtonText.key, cancelButtonText.params);
    return this.simpleConfirmation(messageVal, titleVal, okButtonTextVal, cancelButtonTextVal);
  }

  successNotificationUniversel(head: TranslateModel, body: TranslateModel): void {
    const headVal = !head || this.languageService.translate(head.key, head.params);
    const bodyVal = !body || this.languageService.translate(body.key, body.params);
    return this.successNotification(headVal, bodyVal);
  }

  successNotification(head: string, body: string): void {
    const toastConfig = this.getNotificationConfig();
    toastConfig.timeout = 5000;
    toastConfig.bodyMaxLength = (body || '').length;
    this.snotifyService.success(body, head, toastConfig);
    this.resetConfig();
  }

  infoNotificationUniversel(head: TranslateModel, body: TranslateModel): void {
    const headVal = !head || this.languageService.translate(head.key, head.params);
    const bodyVal = !body || this.languageService.translate(body.key, body.params);
    return this.infoNotification(headVal, bodyVal);
  }

  infoNotification(head: string, body: string): void {
    const toastConfig = this.getNotificationConfig();
    toastConfig.timeout = 5000;
    toastConfig.bodyMaxLength = (body || '').length;
    this.snotifyService.info(body, head, toastConfig);
    this.resetConfig();
  }

  errorNotificationUniversel(head: TranslateModel, body: TranslateModel): void {
    const headVal = !head || this.languageService.translate(head.key, head.params);
    const bodyVal = !body || this.languageService.translate(body.key, body.params);
    return this.errorNotification(headVal, bodyVal);
  }

  errorNotification(head: string, body: string): void {
    const toastConfig = this.getNotificationConfig();
    toastConfig.timeout = 2000;
    toastConfig.bodyMaxLength = (body || '').length;
    const snotObject = this.snotifyService.error(body, head, toastConfig);

    this.errorObjects.push(snotObject.id);
    this.resetConfig();
  }

  warningNotificationUniversel(head: TranslateModel, body: TranslateModel): void {
    const headVal = !head || this.languageService.translate(head.key, head.params);
    const bodyVal = !body || this.languageService.translate(body.key, body.params);
    return this.warningNotification(headVal, bodyVal);
  }

  warningNotification(head: string, body: string): void {
    const toastConfig = this.getNotificationConfig();
    toastConfig.timeout = 5000;
    toastConfig.bodyMaxLength = (body || '').length;
    this.snotifyService.warning(body, head, toastConfig);
    this.resetConfig();
  }

  simpleNotificationUniversel(head: TranslateModel, body: TranslateModel): void {
    const headVal = !head || this.languageService.translate(head.key, head.params);
    const bodyVal = !body || this.languageService.translate(body.key, body.params);
    return this.simpleNotification(headVal, bodyVal);
  }

  simpleNotification(head: string, body: string): void {
    const toastConfig = this.getNotificationConfig();
    toastConfig.timeout = 5000;
    toastConfig.bodyMaxLength = (body || '').length;
    this.snotifyService.simple(body, head, toastConfig);
    this.resetConfig();
  }

  /**
   * This is used to design custom styled notification using html tags
   * Use "customConfig" method to change the default notification settings
   * @param htmlString html tags with styles and text in it.
   */
  public htmlNotification(htmlString: string | SafeHtml, options?: ToastConfig) {
    if (htmlString) {
      if (Boolean(options)) {
        this.toastConfig = options;
      }

      const snotObject = this.snotifyService.html(htmlString, this.getNotificationConfig());
      if (this.toastConfig.type === ToastNotificationType.Error) {
        this.errorObjects.push(snotObject.id);
      }
      this.resetConfig();
    }
  }

  public clearAllToastNotifications() {
    this.snotifyService.clear();
    this.resetConfig();
  }

  public removeErrorToastNotifications() {
    Object.keys(this.errorObjects).forEach(i => {
      this.snotifyService.remove(this.errorObjects[i].id);
    });
    this.errorObjects = [];
  }

  private getNotificationConfig(): SnotifyToastConfig {
    this.snotifyService.setDefaults({
      global: {
        newOnTop: true,
        maxAtPosition: 3,
        maxOnScreen: 3
      }
    });

    return {
      bodyMaxLength: this.toastConfig.bodyMaxLength,
      titleMaxLength: this.toastConfig.titleMaxLength,
      backdrop: this.toastConfig.backdrop,
      position: this.toastConfig.position,
      timeout: this.toastConfig.timeout,
      showProgressBar: this.toastConfig.showProgressBar,
      closeOnClick: this.toastConfig.closeOnClick,
      pauseOnHover: this.toastConfig.pauseOnHover,
      icon: this.toastConfig.icon,
      type: this.toastConfig.type as SnotifyType
    };
  }

  private resetConfig() {
    this.toastConfig = undefined;
    this.toastConfig = new ToastConfig();
  }
}

@Injectable({
  providedIn: 'root'
})
export class DialogService {
  alert: (message: string, title: string) => void;
  confirm: (message: string, title: string, okButtonText?: string, cancelButtonText?: string) => Promise<boolean>;
}
