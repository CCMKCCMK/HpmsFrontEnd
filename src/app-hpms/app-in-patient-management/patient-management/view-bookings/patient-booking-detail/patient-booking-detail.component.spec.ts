import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientBookingDetailComponent } from './patient-booking-detail.component';

describe('PatientBookingDetailComponent', () => {
  let component: PatientBookingDetailComponent;
  let fixture: ComponentFixture<PatientBookingDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PatientBookingDetailComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PatientBookingDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
