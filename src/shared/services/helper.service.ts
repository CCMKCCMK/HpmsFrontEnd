import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { of, Observable, throwError } from 'rxjs';
import { SnackBarService } from './snack.bar.service';
import { DatePipe } from '@angular/common';
import { AppDateFormatt, HttpStatusCodes, PatientUserCredentails, StorageKey } from 'app-hpms/constants/App.Enums';
import { GlobalConstant } from 'app-hpms/constants/App.Constants';
import { RouteData } from 'app-hpms/commons/model/route-data.model';
import { ConfigService } from './config-service';
import { GeneralSettings } from 'app-hpms/app-accounts/model/general-settings.model';
import { BookingStatus } from '@shared/constants/booking-status.enum';
import { UserMembershipLogin } from '@shared/models/user-membership-login';
import { AppCustomSettingsService } from 'app-hpms/commons/services/app-custom-settings.service';
import { HttpErrorResponse } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class HelperService {
  private _userName!: string;

  private topBarHiddenRoutes = ['login', 'termsAndCondition', 'privacyPolicy'];
  constructor(
    private router: Router,
    private snackBarService: SnackBarService,
    private configService: ConfigService,
    private appCustomSettingsService: AppCustomSettingsService
  ) {}

  // return the global window object
  get nativeWindow(): any {
    return window;
  }

  get userName(): string {
    return this._userName;
  }
  set userName(value: string) {
    this._userName = value;
  }
  cloneObject(data: any) {
    return JSON.stringify(data);
  }
  hasActiveToken() {
    const isValidUser = this.getAccessToken();
    return Boolean(isValidUser);
  }
  deepCloneObject(data: any) {
    return JSON.parse(JSON.stringify(data));
  }

  getObjectKeys(object: {}): string[] {
    if (!object || typeof object !== 'object') {
      throw new Error('Only objects can be passed to retrieve its own enumerable properties(keys).');
    }
    return Object.keys(object);
  }

  searchInArray(inputArray, lookUpArray): any[] {
    const result: any[] = [];
    outer: for (let index = 0; index < inputArray.length; index++) {
      const item = inputArray[index];
      for (let i = 0; i < lookUpArray.length; i++) {
        const lookUpItem = lookUpArray[i];
        if (item[lookUpItem.key] !== lookUpItem.value) {
          continue outer;
        }
      }
      result.push(item);
    }
    return result;
  }
  redirectToRouteWithParam(routeData: any) {
    this.router.navigate(routeData);
  }
  redirectToURL(url: string) {
    this.router.navigate([url]);
  }
  reloadRouteByUrl(urlToLoad: string) {
    window.location.href = urlToLoad;
    window.location.reload();
  }
  logOut(url: string) {
    this.redirectToURL(url);
  }
  reloadCurrentRoute() {
    let currentUrl = this.router.url;
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate([currentUrl]);
    });
  }
  setAccessToken(token: string) {
    this.setLocalStorage(GlobalConstant.accessToken, token);
  }

  getAccessToken(): string {
    return this.getLocalStorage(GlobalConstant.accessToken);
  }

  getBookingStatus(isInPatient: boolean): string[] {
    const bookingStatusList: string[] = isInPatient
      ? [BookingStatus.Select, BookingStatus.Admitted, BookingStatus.ShiftedToIcu, BookingStatus.ShiftedToWard, BookingStatus.Discharged]
      : [BookingStatus.Select, BookingStatus.Confirmed, BookingStatus.InProgress, BookingStatus.Cancelled, BookingStatus.Completed];
    return bookingStatusList;
  }
  getAppointmentBookingStatus(): string[] {
    const bookingStatusList: string[] = [
      BookingStatus.Select,
      BookingStatus.Confirmed,
      BookingStatus.InProgress,
      BookingStatus.Completed,
      BookingStatus.Cancelled,
      BookingStatus.ReScheduled
    ];
    return bookingStatusList;
  }
  getLabBookingStatus(): string[] {
    const bookingStatusList: string[] = [
      BookingStatus.Select,
      BookingStatus.Confirmed,
      BookingStatus.InProgress,
      BookingStatus.ReportGenerated,
      BookingStatus.ReportIssued
    ];
    return bookingStatusList;
  }
  getEnumsToArray(enumData): number[] {
    const enumKeys = Object.keys(enumData)
      .filter(f => !isNaN(Number(f)))
      .map(Number);
    return enumKeys;
  }
  getApiDomainName(): string[] {
    const domainName = [];
    const apiDomainPattern = /http:\/\/(.+?)\/.*?/i;
    const matches = this.configService?.configuration?.apiBaseUrl.match(apiDomainPattern);
    const regexMatchCount = 2;
    if (matches.length === regexMatchCount) {
      domainName.push(matches[1]);
    }
    return domainName;
  }
  groupAndSum(arr, groupKey, sumKey) {
    var result = [];
    arr.reduce(function (res, value) {
      if (!res[value[groupKey]]) {
        const resultGroup = {};
        resultGroup[groupKey] = value[groupKey];
        resultGroup[sumKey] = 0;
        res[value[groupKey]] = resultGroup;
        result.push(res[value[groupKey]]);
      }
      res[value[groupKey]][sumKey] += value[sumKey];
      return res;
    }, {});
    return result;
  }
  get isSpecialUser(): boolean {
    const storageItem = this.getLocalStorage(StorageKey.IsRootUser);
    return Boolean(storageItem) && storageItem.toLowerCase() === 'true';
  }
  setLocalStorage(key: string, value: any) {
    localStorage.setItem(key, value);
  }

  set userMenus(value: RouteData[]) {
    localStorage.setItem(StorageKey.UserMenu, JSON.stringify(value));
  }
  get userMenus(): RouteData[] {
    const storageItem = localStorage.getItem(StorageKey.UserMenu);
    return storageItem ? (JSON.parse(storageItem) as RouteData[]) : [];
  }
  set appGeneralSettings(value: GeneralSettings) {
    localStorage.setItem(StorageKey.GeneralSettings, JSON.stringify(value));
  }
  get appGeneralSettings(): GeneralSettings {
    const storageItem = localStorage.getItem(StorageKey.GeneralSettings);
    return storageItem ? (JSON.parse(storageItem) as GeneralSettings) : null;
  }
  get loggedInAsDoctor(): boolean {
    const isDoctor = this.getLocalStorage(StorageKey.UserRole)?.toLowerCase() === 'doctor';
    return isDoctor;
  }
  get getWidth(): any {
    if (document.body.offsetWidth < 850) {
      return '90%';
    }

    return '99.5%';
  }
  getLocalStorage(key: string): string {
    const storageItem = localStorage.getItem(key);
    return storageItem || '';
  }

  clearLocalStorage() {
    localStorage.removeItem(StorageKey.UserRole);
    localStorage.removeItem(StorageKey.UserMenu);
    localStorage.removeItem(StorageKey.LoginUserEmailId);
    localStorage.removeItem(StorageKey.UserName);
    localStorage.removeItem(StorageKey.GeneralSettings);
    localStorage.removeItem(GlobalConstant.accessToken);
    this.userMenus = [];
    this._userName = '';
  }

  isValidEmail(email): boolean {
    return true;
    // return AppConstants.emailRegularExpression.test(String(email).toLowerCase());
  }

  catchHttpError(response: HttpErrorResponse, defaultValue?: any): Observable<any> {
    let message = '';
    let error = response?.error;
    // this.parseErrorMessageFrom(response);
    //If api is not available redirect the applciation to login page
    if (error?.status === HttpStatusCodes.ServiceNotAvailable || response?.status === HttpStatusCodes.ServiceNotAvailable) {
      this.clearLocalStorage();
      window.location.href = '/#/loginLayout/loginHome';
      return of({});
    }
    if (response?.status === HttpStatusCodes.ServiceNotAvailable || error?.status === HttpStatusCodes.NotFound) {
      message = defaultValue;
    } else {
      const defaultError = ''; // 'Error while processing your request, please try again later.';
      message = error ? error?.message : defaultError;
    }
    if (message) {
      this.snackBarService.errorNotification('Error', message);
    }
    if (error?.status === HttpStatusCodes.NotFound) {
      return of({});
    }
    return throwError(() => new Error(message));
  }
  getGenderList(): string[] {
    return ['Male', 'Female', 'Transgender'];
  }

  getPatientTypes(): string[] {
    return ['IN', 'OUT'];
  }
  parseDate(dateValue: any) {
    if (!dateValue) {
      return null;
    }
    const datePipe = new DatePipe('en-Us');
    return datePipe.transform(dateValue, AppDateFormatt.EST);
  }
  getPatientLoginCredentials(id, patientName): UserMembershipLogin {
    var userNamePrefix = patientName.substring(0, 2);
    var userNameSuffix = patientName.length === 2 ? '' : patientName.substring(patientName.length - 2);
    const userName =
      this.appCustomSettingsService?.settings?.patientIdPrefix +
      id +
      userNamePrefix +
      userNameSuffix +
      PatientUserCredentails.UserNameSuffix;
    const password =
      PatientUserCredentails.DefaultPasswordPrefix +
      this.appCustomSettingsService?.settings?.patientIdPrefix +
      id +
      PatientUserCredentails.DefaultPasswordSuffix;

    return { username: userName.toLowerCase(), password: password };
  }

  hideMenusByRouteUrl(routeUrl: string): boolean {
    const rootRoutePath = routeUrl?.startsWith('/') ? routeUrl?.substring(1) : routeUrl;
    const pathUri = rootRoutePath?.substring(rootRoutePath.lastIndexOf('/') + 1);
    return this.topBarHiddenRoutes.indexOf(pathUri) > -1;
  }
}
