import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientReportByIdNameComponent } from './patient-report-by-id-name.component';

describe('PatientReportByIdNameComponent', () => {
  let component: PatientReportByIdNameComponent;
  let fixture: ComponentFixture<PatientReportByIdNameComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PatientReportByIdNameComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PatientReportByIdNameComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
