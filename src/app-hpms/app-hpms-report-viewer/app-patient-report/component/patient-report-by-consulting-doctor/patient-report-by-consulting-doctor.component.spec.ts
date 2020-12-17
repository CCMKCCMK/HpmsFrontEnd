import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientReportByConsultingDoctorComponent } from './patient-report-by-consulting-doctor.component';

describe('PatientReportByConsultingDoctorComponent', () => {
  let component: PatientReportByConsultingDoctorComponent;
  let fixture: ComponentFixture<PatientReportByConsultingDoctorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PatientReportByConsultingDoctorComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PatientReportByConsultingDoctorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
