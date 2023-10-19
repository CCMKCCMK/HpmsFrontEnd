import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PharmacyRackReportComponent } from './pharmacy-rack-report.component';

describe('PharmacyRackReportComponent', () => {
  let component: PharmacyRackReportComponent;
  let fixture: ComponentFixture<PharmacyRackReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PharmacyRackReportComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PharmacyRackReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
