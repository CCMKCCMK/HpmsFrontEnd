import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientMedicineScheduleComponent } from './patient-medicine-schedule.component';

describe('PatientMedicineScheduleComponent', () => {
  let component: PatientMedicineScheduleComponent;
  let fixture: ComponentFixture<PatientMedicineScheduleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PatientMedicineScheduleComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PatientMedicineScheduleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
