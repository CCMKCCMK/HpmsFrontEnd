import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MedicalTestReportComponent } from './medical-test-report.component';

describe('MedicalTestReportComponent', () => {
  let component: MedicalTestReportComponent;
  let fixture: ComponentFixture<MedicalTestReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MedicalTestReportComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MedicalTestReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
