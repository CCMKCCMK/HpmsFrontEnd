import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SchedulerAppointmentFormComponent } from './scheduler-appointment-form.component';

describe('SchedulerAppointmentFormComponent', () => {
  let component: SchedulerAppointmentFormComponent;
  let fixture: ComponentFixture<SchedulerAppointmentFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SchedulerAppointmentFormComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SchedulerAppointmentFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
