import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientPeriodicReportComponent } from './patient-periodic-report.component';

describe('PatientPeriodicReportComponent', () => {
  let component: PatientPeriodicReportComponent;
  let fixture: ComponentFixture<PatientPeriodicReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PatientPeriodicReportComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PatientPeriodicReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
