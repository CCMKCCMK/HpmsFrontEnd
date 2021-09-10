import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { environment } from '@environments/environment';
import { emailregex } from 'app-hpms/constants/App.Constants';
import { UserLogin } from '../model/user-login';
import { LoginService } from './services/login.service';

@Component({
  selector: 'hpms-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  providers: [LoginService]
})
export class LoginComponent implements OnInit {
  formGroup: FormGroup;
  titleAlert = '';
  userLogin: UserLogin;
  param = { productName: environment.productName };
  constructor(private formBuilder: FormBuilder, private loginService: LoginService) {}

  ngOnInit() {
    this.createForm();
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
        this.titleAlert = 'You need to specify at least 3 characters';
      } else {
        this.formGroup.get('name').setValidators(Validators.required);
      }
      this.formGroup.get('name').updateValueAndValidity();
    });
  }

  get name() {
    return this.formGroup.get('name') as FormControl;
  }

  getErrorEmail() {
    return this.formGroup.get('username').hasError('required')
      ? 'Field is required'
      : this.formGroup.get('username').hasError('pattern')
      ? 'Not a valid emailaddress'
      : this.formGroup.get('username').hasError('alreadyInUse')
      ? 'This emailaddress is already in use'
      : '';
  }

  getErrorPassword() {
    return 'Field is required';
  }

  onSubmit(userLogin: UserLogin) {
    if (!this.formGroup.valid) {
      return;
    }
    this.loginService.authenticate(userLogin);
  }
}
