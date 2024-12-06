import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, UntypedFormControl, Validators } from '@angular/forms';
import { environment } from '@environments/environment';
import { LanguageService } from '@shared/services/language.service';
import { emailregex, GlobalConstant } from 'app-hpms/constants/App.Constants';
import { UserLogin } from '../model/user-login';
import { LoginService } from './services/login.service';
import { AppSettingsService } from 'app-hpms/services/app-settings.service';
import { DemoUserCredentials } from 'app-hpms/commons/model/demo-user-credentials';
import { concatMap, delay } from 'rxjs/operators';
import { ApplicationSettings } from 'app-hpms/commons/model/application-settings.model';
import { ConfigService } from '@shared/services/config-service';
import { HelperService } from '@shared/services/helper.service';

@Component({
  selector: 'hpms-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  providers: [LoginService]
})
export class LoginComponent implements OnInit {
  formGroup: UntypedFormGroup;
  titleAlert = '';
  userLogin: UserLogin;
  param = { productName: environment.productName };
  private _applicationSettings: ApplicationSettings;
  constructor(
    private helperService: HelperService,
    private formBuilder: UntypedFormBuilder,
    private loginService: LoginService,
    private languageService: LanguageService,
    private configService: ConfigService,
    private appSettingsService: AppSettingsService
  ) {}

  ngOnInit() {
    if (this.isLoggedIn) {
      this.helperService.redirectToURL(GlobalConstant.hpmsDahboardHome);
      return;
    }
    this.configService
      .initCustomConfigBeforeLogin()
      .pipe(
        delay(50),
        concatMap(() => this.appSettingsService.initApplicationSettings())
      )
      .subscribe(() => {
        this._applicationSettings = this.appSettingsService?.applicationSettings;
      });
    this.createForm();
  }
  get displayDemoUserCredentials(): boolean {
    return this._applicationSettings?.displayDemoUserCredentials;
  }

  get isLoggedIn() {
    return this.helperService.hasActiveToken() && this.helperService?.userMenus?.length > 0;
  }
  get demoUserCredentials(): DemoUserCredentials[] {
    return this._applicationSettings?.demoUserCredentials;
  }

  createForm() {
    // tslint:disable-next-line: max-line-length
    this.formGroup = this.formBuilder.group({
      username: ['', [Validators.required, Validators.pattern(emailregex)]],
      password: ['', [Validators.required]]
    });
  }

  setChangeValidate() {
    this.formGroup.get('validate').valueChanges.subscribe(validate => {
      if (validate === '1') {
        this.formGroup.get('name').setValidators([Validators.required, Validators.minLength(3)]);
        this.titleAlert = this.languageService.translate('accounts.login.errMessage2');
      } else {
        this.formGroup.get('name').setValidators(Validators.required);
      }
      this.formGroup.get('name').updateValueAndValidity();
    });
  }

  get name() {
    return this.formGroup.get('name') as UntypedFormControl;
  }

  getErrorEmail() {
    return this.formGroup.get('username').hasError('required')
      ? this.requiredFieldError
      : this.formGroup.get('username').hasError('pattern')
      ? this.validEmailError
      : this.formGroup.get('username').hasError('alreadyInUse')
      ? this.emailIsAlreadyUsingError
      : '';
  }

  get requiredFieldError() {
    return this.languageService.translate('accounts.login.errMessage3');
  }
  get validEmailError() {
    return this.languageService.translate('accounts.login.errMessage4');
  }
  get emailIsAlreadyUsingError() {
    return this.languageService.translate('accounts.login.errMessage5');
  }
  get isValidForm() {
    return this.formGroup?.valid;
  }
  onSubmit(userLogin: UserLogin) {
    if (!this.formGroup.valid) {
      return;
    }
    this.loginService.authenticate(userLogin);
  }
}
