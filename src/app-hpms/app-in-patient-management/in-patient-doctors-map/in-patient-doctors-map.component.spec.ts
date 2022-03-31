import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InPatientDoctorsMapComponent } from './in-patient-doctors-map.component';

describe('InPatientDoctorsMapComponent', () => {
  let component: InPatientDoctorsMapComponent;
  let fixture: ComponentFixture<InPatientDoctorsMapComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InPatientDoctorsMapComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InPatientDoctorsMapComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
