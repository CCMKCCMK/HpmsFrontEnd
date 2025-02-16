import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditDiagnosisScheduleChargesComponent } from './edit-diagnosis-schedule-charges.component';

describe('EditDiagnosisScheduleChargesComponent', () => {
  let component: EditDiagnosisScheduleChargesComponent;
  let fixture: ComponentFixture<EditDiagnosisScheduleChargesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditDiagnosisScheduleChargesComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditDiagnosisScheduleChargesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
