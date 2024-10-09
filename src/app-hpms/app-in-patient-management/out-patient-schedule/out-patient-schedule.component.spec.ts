import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OutPatientScheduleComponent } from './out-patient-schedule.component';

describe('OutPatientScheduleComponent', () => {
  let component: OutPatientScheduleComponent;
  let fixture: ComponentFixture<OutPatientScheduleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OutPatientScheduleComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OutPatientScheduleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
