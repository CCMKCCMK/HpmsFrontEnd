import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditInPatientScheduleComponent } from './edit-in-patient-schedule.component';

describe('EditInPatientScheduleComponent', () => {
  let component: EditInPatientScheduleComponent;
  let fixture: ComponentFixture<EditInPatientScheduleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditInPatientScheduleComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditInPatientScheduleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
