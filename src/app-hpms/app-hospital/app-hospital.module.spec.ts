import { AppHospitalModule } from './app-hospital.module';

describe('AppHospitalModule', () => {
  let appHospitalModule: AppHospitalModule;

  beforeEach(() => {
    appHospitalModule = new AppHospitalModule();
  });

  it('should create an instance', () => {
    expect(appHospitalModule).toBeTruthy();
  });
});
