import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientBedMapComponent } from './patient-bed-map.component';

describe('PatientBedMapComponent', () => {
  let component: PatientBedMapComponent;
  let fixture: ComponentFixture<PatientBedMapComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PatientBedMapComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PatientBedMapComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
