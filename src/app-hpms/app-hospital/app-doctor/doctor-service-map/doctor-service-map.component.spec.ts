import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DoctorServiceMapComponent } from './doctor-service-map.component';

describe('DoctorScheduleMapComponent', () => {
  let component: DoctorServiceMapComponent;
  let fixture: ComponentFixture<DoctorServiceMapComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DoctorServiceMapComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DoctorServiceMapComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
