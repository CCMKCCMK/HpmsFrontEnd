import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientBillReportComponent } from './patient-bill-report.component';

describe('PatientBillReportComponent', () => {
  let component: PatientBillReportComponent;
  let fixture: ComponentFixture<PatientBillReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PatientBillReportComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PatientBillReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
