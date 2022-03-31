import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditDoctorServiceMapComponent } from './edit-doctor-service-map.component';

describe('EditDoctorScheduleMapComponent', () => {
  let component: EditDoctorServiceMapComponent;
  let fixture: ComponentFixture<EditDoctorServiceMapComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditDoctorServiceMapComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditDoctorServiceMapComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
