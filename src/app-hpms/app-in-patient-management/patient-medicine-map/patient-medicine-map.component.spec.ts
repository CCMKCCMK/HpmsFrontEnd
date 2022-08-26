import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientMedicineMapComponent } from './patient-medicine-map.component';

describe('PatientMedicineMapComponent', () => {
  let component: PatientMedicineMapComponent;
  let fixture: ComponentFixture<PatientMedicineMapComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PatientMedicineMapComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PatientMedicineMapComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
