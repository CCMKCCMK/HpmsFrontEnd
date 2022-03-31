import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientLabTestBookingQueueComponent } from './patient-lab-test-booking-queue.component';

describe('PatientLabTestBookingQueueComponent', () => {
  let component: PatientLabTestBookingQueueComponent;
  let fixture: ComponentFixture<PatientLabTestBookingQueueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PatientLabTestBookingQueueComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PatientLabTestBookingQueueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
