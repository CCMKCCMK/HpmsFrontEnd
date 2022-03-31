import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InPatientRadiologyComponent } from './in-patient-radiology.component';

describe('InPatientRadiologyComponent', () => {
  let component: InPatientRadiologyComponent;
  let fixture: ComponentFixture<InPatientRadiologyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InPatientRadiologyComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InPatientRadiologyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
