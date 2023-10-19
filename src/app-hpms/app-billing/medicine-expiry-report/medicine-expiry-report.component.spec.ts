import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MedicineExpiryReportComponent } from './medicine-expiry-report.component';

describe('MedicineExpiryReportComponent', () => {
  let component: MedicineExpiryReportComponent;
  let fixture: ComponentFixture<MedicineExpiryReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MedicineExpiryReportComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MedicineExpiryReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
