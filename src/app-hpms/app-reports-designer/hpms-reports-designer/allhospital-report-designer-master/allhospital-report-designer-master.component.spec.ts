import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { AllhospitalReportDesignerMasterComponent } from './allhospital-report-designer-master.component';

describe('AllhospitalReportDesignerMasterComponent', () => {
  let component: AllhospitalReportDesignerMasterComponent;
  let fixture: ComponentFixture<AllhospitalReportDesignerMasterComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ AllhospitalReportDesignerMasterComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AllhospitalReportDesignerMasterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
