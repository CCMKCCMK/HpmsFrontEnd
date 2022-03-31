import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditInPatientLaboratoryMapComponent } from './edit-in-patient-laboratory-map.component';

describe('EditInPatientLaboratoryMapComponent', () => {
  let component: EditInPatientLaboratoryMapComponent;
  let fixture: ComponentFixture<EditInPatientLaboratoryMapComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditInPatientLaboratoryMapComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditInPatientLaboratoryMapComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
