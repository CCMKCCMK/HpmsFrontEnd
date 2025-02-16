import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DiagnosisScheduleChargesComponent } from './diagnosis-schedule-charges.component';

describe('DiagnosisScheduleChargesComponent', () => {
  let component: DiagnosisScheduleChargesComponent;
  let fixture: ComponentFixture<DiagnosisScheduleChargesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DiagnosisScheduleChargesComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DiagnosisScheduleChargesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
