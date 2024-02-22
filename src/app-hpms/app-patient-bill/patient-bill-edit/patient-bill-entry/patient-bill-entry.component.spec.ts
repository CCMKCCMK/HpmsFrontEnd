import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientBillEntryComponent } from './patient-bill-entry.component';

describe('PatientBillEntryComponent', () => {
  let component: PatientBillEntryComponent;
  let fixture: ComponentFixture<PatientBillEntryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PatientBillEntryComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PatientBillEntryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
