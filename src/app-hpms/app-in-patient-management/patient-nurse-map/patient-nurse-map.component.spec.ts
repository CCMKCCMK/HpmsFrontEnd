import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientNurseMapComponent } from './patient-nurse-map.component';

describe('PatientNurseMapComponent', () => {
  let component: PatientNurseMapComponent;
  let fixture: ComponentFixture<PatientNurseMapComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PatientNurseMapComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PatientNurseMapComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
