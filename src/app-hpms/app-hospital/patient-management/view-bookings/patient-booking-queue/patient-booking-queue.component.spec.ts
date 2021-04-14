import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientBookingQueueComponent } from './patient-booking-queue.component';

describe('PatientBookingQueueComponent', () => {
  let component: PatientBookingQueueComponent;
  let fixture: ComponentFixture<PatientBookingQueueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PatientBookingQueueComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PatientBookingQueueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
