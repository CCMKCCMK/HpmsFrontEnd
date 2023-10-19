import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientReportByFilterComponent } from './patient-report-by-filter.component';

describe('PatientReportByFilterComponent', () => {
  let component: PatientReportByFilterComponent;
  let fixture: ComponentFixture<PatientReportByFilterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PatientReportByFilterComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PatientReportByFilterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
