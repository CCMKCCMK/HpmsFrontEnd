import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientBillEditComponent } from './patient-bill-edit.component';

describe('PatientBillEditComponent', () => {
  let component: PatientBillEditComponent;
  let fixture: ComponentFixture<PatientBillEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PatientBillEditComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PatientBillEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
