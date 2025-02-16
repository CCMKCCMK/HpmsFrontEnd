import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DiagnosisScheduleDetailsComponent } from './diagnosis-schedule-details.component';

describe('DiagnosisScheduleDetailsComponent', () => {
  let component: DiagnosisScheduleDetailsComponent;
  let fixture: ComponentFixture<DiagnosisScheduleDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DiagnosisScheduleDetailsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DiagnosisScheduleDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
