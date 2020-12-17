import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientReportbydiagnosisComponent } from './patient-reportbydiagnosis.component';

describe('PatientReportbydiagnosisComponent', () => {
  let component: PatientReportbydiagnosisComponent;
  let fixture: ComponentFixture<PatientReportbydiagnosisComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PatientReportbydiagnosisComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PatientReportbydiagnosisComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
