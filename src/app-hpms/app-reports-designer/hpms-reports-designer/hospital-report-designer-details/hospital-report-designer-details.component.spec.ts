import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { HospitalReportDesignerDetailsComponent } from './hospital-report-designer-details.component';

describe('HospitalReportDesignerDetailsComponent', () => {
  let component: HospitalReportDesignerDetailsComponent;
  let fixture: ComponentFixture<HospitalReportDesignerDetailsComponent>;

  beforeEach(async(() => {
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
