import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditDiagnosisSchedulePaymentsComponent } from './edit-diagnosis-schedule-payments.component';

describe('EditDiagnosisSchedulePaymentsComponent', () => {
  let component: EditDiagnosisSchedulePaymentsComponent;
  let fixture: ComponentFixture<EditDiagnosisSchedulePaymentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditDiagnosisSchedulePaymentsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditDiagnosisSchedulePaymentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
