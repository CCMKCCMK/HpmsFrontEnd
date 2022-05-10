import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientMtpEditComponent } from './patient-mtp-edit.component';

describe('PatientMtpEditComponent', () => {
  let component: PatientMtpEditComponent;
  let fixture: ComponentFixture<PatientMtpEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PatientMtpEditComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PatientMtpEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
