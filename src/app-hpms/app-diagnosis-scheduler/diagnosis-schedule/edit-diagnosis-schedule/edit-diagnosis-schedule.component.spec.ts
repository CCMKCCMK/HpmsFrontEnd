import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditDiagnosisScheduleComponent } from './edit-diagnosis-schedule.component';

describe('EditDiagnosisScheduleComponent', () => {
  let component: EditDiagnosisScheduleComponent;
  let fixture: ComponentFixture<EditDiagnosisScheduleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditDiagnosisScheduleComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditDiagnosisScheduleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
