import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { HospitalReportDesignerViewComponent } from './hospital-report-designer-view.component';

describe('HospitalReportDesignerViewComponent', () => {
  let component: HospitalReportDesignerViewComponent;
  let fixture: ComponentFixture<HospitalReportDesignerViewComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ HospitalReportDesignerViewComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(HospitalReportDesignerViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
