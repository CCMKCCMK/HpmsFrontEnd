import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MedicalTestProfitLossReportComponent } from './medical-test-profit-loss-report.component';

describe('MedicalTestProfitLossReportComponent', () => {
  let component: MedicalTestProfitLossReportComponent;
  let fixture: ComponentFixture<MedicalTestProfitLossReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MedicalTestProfitLossReportComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MedicalTestProfitLossReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
