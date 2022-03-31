import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientLabTestBookingComponent } from './patient-lab-test-booking.component';

describe('PatientLabTestBookingComponent', () => {
  let component: PatientLabTestBookingComponent;
  let fixture: ComponentFixture<PatientLabTestBookingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PatientLabTestBookingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PatientLabTestBookingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
