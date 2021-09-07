import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { HospitalReportDesignerMasterComponent } from './hospital-report-designer-master.component';

describe('HospitalReportDesignerMasterComponent', () => {
  let component: HospitalReportDesignerMasterComponent;
  let fixture: ComponentFixture<HospitalReportDesignerMasterComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ HospitalReportDesignerMasterComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(HospitalReportDesignerMasterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
