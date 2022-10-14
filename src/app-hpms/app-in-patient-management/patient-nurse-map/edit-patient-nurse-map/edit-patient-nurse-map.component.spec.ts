import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditPatientNurseMapComponent } from './edit-patient-nurse-map.component';

describe('EditPatientNurseMapComponent', () => {
  let component: EditPatientNurseMapComponent;
  let fixture: ComponentFixture<EditPatientNurseMapComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditPatientNurseMapComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditPatientNurseMapComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
