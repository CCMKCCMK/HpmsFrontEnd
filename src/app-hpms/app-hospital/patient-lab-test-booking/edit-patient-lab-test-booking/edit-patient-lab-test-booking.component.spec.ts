import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditPatientLabTestBookingComponent } from './edit-patient-lab-test-booking.component';

describe('EditPatientLabTestBookingComponent', () => {
  let component: EditPatientLabTestBookingComponent;
  let fixture: ComponentFixture<EditPatientLabTestBookingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditPatientLabTestBookingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditPatientLabTestBookingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
