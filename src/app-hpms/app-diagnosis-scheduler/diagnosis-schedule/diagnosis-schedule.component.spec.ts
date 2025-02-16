import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DiagnosisScheduleComponent } from './diagnosis-schedule.component';

describe('DiagnosisScheduleComponent', () => {
  let component: DiagnosisScheduleComponent;
  let fixture: ComponentFixture<DiagnosisScheduleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DiagnosisScheduleComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DiagnosisScheduleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
