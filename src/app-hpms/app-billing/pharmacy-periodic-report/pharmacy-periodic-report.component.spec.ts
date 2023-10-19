import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PharmacyPeriodicReportComponent } from './pharmacy-periodic-report.component';

describe('PharmacyPeriodicReportComponent', () => {
  let component: PharmacyPeriodicReportComponent;
  let fixture: ComponentFixture<PharmacyPeriodicReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PharmacyPeriodicReportComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PharmacyPeriodicReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
