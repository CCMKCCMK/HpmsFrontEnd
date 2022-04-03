import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientMtpComponent } from './patient-mtp.component';

describe('PatientMtpComponent', () => {
  let component: PatientMtpComponent;
  let fixture: ComponentFixture<PatientMtpComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PatientMtpComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PatientMtpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
