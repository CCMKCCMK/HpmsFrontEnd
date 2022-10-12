import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientOperationTheaterMapEditComponent } from './patient-operation-theater-map-edit.component';

describe('PatientOperationTheaterMapEditComponent', () => {
  let component: PatientOperationTheaterMapEditComponent;
  let fixture: ComponentFixture<PatientOperationTheaterMapEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PatientOperationTheaterMapEditComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PatientOperationTheaterMapEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
