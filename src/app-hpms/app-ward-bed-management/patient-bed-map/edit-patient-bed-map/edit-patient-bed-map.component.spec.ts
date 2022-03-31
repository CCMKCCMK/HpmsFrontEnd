import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditPatientBedMapComponent } from './edit-patient-bed-map.component';

describe('EditPatientBedMapComponent', () => {
  let component: EditPatientBedMapComponent;
  let fixture: ComponentFixture<EditPatientBedMapComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditPatientBedMapComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditPatientBedMapComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
