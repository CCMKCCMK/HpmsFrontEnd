import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientOperationTheaterMapComponent } from './patient-operation-theater-map.component';

describe('PatientOperationTheaterMapComponent', () => {
  let component: PatientOperationTheaterMapComponent;
  let fixture: ComponentFixture<PatientOperationTheaterMapComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PatientOperationTheaterMapComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PatientOperationTheaterMapComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
