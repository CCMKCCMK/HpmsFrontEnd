import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InPatientLaboratoryMapComponent } from './in-patient-laboratory-map.component';

describe('InPatientLaboratoryMapComponent', () => {
  let component: InPatientLaboratoryMapComponent;
  let fixture: ComponentFixture<InPatientLaboratoryMapComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InPatientLaboratoryMapComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InPatientLaboratoryMapComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
