import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditInPatientRadiologyComponent } from './edit-in-patient-radiology.component';

describe('EditInPatientRadiologyComponent', () => {
  let component: EditInPatientRadiologyComponent;
  let fixture: ComponentFixture<EditInPatientRadiologyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditInPatientRadiologyComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditInPatientRadiologyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
