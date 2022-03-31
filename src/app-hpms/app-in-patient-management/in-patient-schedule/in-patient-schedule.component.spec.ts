import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InPatientScheduleComponent } from './in-patient-schedule.component';

describe('InPatientScheduleComponent', () => {
  let component: InPatientScheduleComponent;
  let fixture: ComponentFixture<InPatientScheduleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InPatientScheduleComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InPatientScheduleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
