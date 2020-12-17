import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PharmacyReportHomeComponent } from './pharmacy-report-home.component';

describe('PharmacyReportHomeComponent', () => {
  let component: PharmacyReportHomeComponent;
  let fixture: ComponentFixture<PharmacyReportHomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PharmacyReportHomeComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PharmacyReportHomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
