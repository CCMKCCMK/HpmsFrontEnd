import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientReportHomeComponent } from './patient-report-home.component';

describe('PatientReportHomeComponent', () => {
  let component: PatientReportHomeComponent;
  let fixture: ComponentFixture<PatientReportHomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PatientReportHomeComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PatientReportHomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
