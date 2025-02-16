import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditDiagnosisScheduleDetailsComponent } from './edit-diagnosis-schedule-details.component';

describe('EditDiagnosisScheduleDetailsComponent', () => {
  let component: EditDiagnosisScheduleDetailsComponent;
  let fixture: ComponentFixture<EditDiagnosisScheduleDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditDiagnosisScheduleDetailsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditDiagnosisScheduleDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
