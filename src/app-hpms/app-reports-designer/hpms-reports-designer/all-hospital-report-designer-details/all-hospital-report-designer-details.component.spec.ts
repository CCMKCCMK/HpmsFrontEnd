import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { AllHospitalReportDesignerDetailsComponent } from './all-hospital-report-designer-details.component';

describe('AllHospitalReportDesignerDetailsComponent', () => {
  let component: AllHospitalReportDesignerDetailsComponent;
  let fixture: ComponentFixture<AllHospitalReportDesignerDetailsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ AllHospitalReportDesignerDetailsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AllHospitalReportDesignerDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
