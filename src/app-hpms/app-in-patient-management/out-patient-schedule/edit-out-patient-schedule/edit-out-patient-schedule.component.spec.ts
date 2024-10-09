import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditOutPatientScheduleComponent } from './edit-out-patient-schedule.component';

describe('EditOutPatientScheduleComponent', () => {
  let component: EditOutPatientScheduleComponent;
  let fixture: ComponentFixture<EditOutPatientScheduleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditOutPatientScheduleComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditOutPatientScheduleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
