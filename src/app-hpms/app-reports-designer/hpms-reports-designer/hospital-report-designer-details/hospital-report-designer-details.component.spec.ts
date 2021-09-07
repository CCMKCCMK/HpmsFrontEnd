import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { HospitalReportDesignerDetailsComponent } from './hospital-report-designer-details.component';

describe('HospitalReportDesignerDetailsComponent', () => {
  let component: HospitalReportDesignerDetailsComponent;
  let fixture: ComponentFixture<HospitalReportDesignerDetailsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ HospitalReportDesignerDetailsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(HospitalReportDesignerDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
