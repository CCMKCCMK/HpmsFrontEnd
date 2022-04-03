import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientBillViewComponent } from './patient-bill-view.component';

describe('PatientBillViewComponent', () => {
  let component: PatientBillViewComponent;
  let fixture: ComponentFixture<PatientBillViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PatientBillViewComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PatientBillViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
