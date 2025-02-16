import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DiagnosisSchedulePaymentsComponent } from './diagnosis-schedule-payments.component';

describe('DiagnosisSchedulePaymentsComponent', () => {
  let component: DiagnosisSchedulePaymentsComponent;
  let fixture: ComponentFixture<DiagnosisSchedulePaymentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DiagnosisSchedulePaymentsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DiagnosisSchedulePaymentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
