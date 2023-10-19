import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LaboratortPeriodicReportComponent } from './laboratort-periodic-report.component';

describe('LaboratortPeriodicReportComponent', () => {
  let component: LaboratortPeriodicReportComponent;
  let fixture: ComponentFixture<LaboratortPeriodicReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LaboratortPeriodicReportComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LaboratortPeriodicReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
