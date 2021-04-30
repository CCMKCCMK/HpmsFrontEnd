// The file contents for the current environment will overwrite these during build.
// The build system defaults to the dev environment which uses `environment.ts`, but if you do
// `ng build --env=prod` then `environment.prod.ts` will be used instead.
// The list of which env maps to which file can be found in `.angular-cli.json`.

export const environment = {
  production: true,
  apiBaseUrl: 'http://localhost:50136/api/', // 'http://hpmsapi.sumerakadentalland.in/api/',
  hpmsNotificationHub: 'http://localhost:50136/api/hpmsNotificationHub',
  lockUserOnNNumberOfAttempt: 5,
  productName: 'VIGO Health Care',
  QRLabel: 'VIGO',
  version: '1.0.0',
  serverTimeoutInMilliseconds: 5000,
  bookingRefreshInterval: 120000, //Refresh every 2 minutes
  buildExternalUi: false
};
