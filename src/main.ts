import { enableProdMode } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { AppHpmsModule } from 'app-hpms/app.hpms.module';
import { environment } from './environments/environment';

if (environment.production) {
  enableProdMode();
}
if (!environment.buildExternalUi) {
  platformBrowserDynamic()
    .bootstrapModule(AppHpmsModule)
    .catch(err => console.error(err));
}
// if (environment.buildExternalUi) {
//   platformBrowserDynamic()
//     .bootstrapModule(AppExternalUiModule)
//     .catch(err => console.error(err));
// }
