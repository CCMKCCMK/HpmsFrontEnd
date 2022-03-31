import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditInPatientDoctorMapComponent } from './edit-in-patient-doctor-map.component';

describe('EditInPatientDoctorMapComponent', () => {
  let component: EditInPatientDoctorMapComponent;
  let fixture: ComponentFixture<EditInPatientDoctorMapComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditInPatientDoctorMapComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditInPatientDoctorMapComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
