import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientBillHomeComponent } from './patient-bill-home.component';

describe('PatientBillHomeComponent', () => {
  let component: PatientBillHomeComponent;
  let fixture: ComponentFixture<PatientBillHomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PatientBillHomeComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PatientBillHomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
