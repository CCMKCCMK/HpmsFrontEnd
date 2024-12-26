import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { ProductFeaturesComponent } from './product-features/product-features.component';
export const AccountRouting: Routes = [
  {
    path: '',
    redirectTo: 'loginHome',
    pathMatch: 'full'
  },
  {
    path: 'loginHome',
    component: ProductFeaturesComponent
  },
  {
    path: 'login',
    component: LoginComponent
  }
];
