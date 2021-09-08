import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { HospitalReportDesignerMasterBrowserComponent } from './hospital-report-designer-master-browser.component';

describe('HospitalReportDesignerMasterBrowserComponent', () => {
  let component: HospitalReportDesignerMasterBrowserComponent;
  let fixture: ComponentFixture<HospitalReportDesignerMasterBrowserComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ HospitalReportDesignerMasterBrowserComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(HospitalReportDesignerMasterBrowserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
