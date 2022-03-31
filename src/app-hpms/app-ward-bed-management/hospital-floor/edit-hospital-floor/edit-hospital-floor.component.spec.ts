import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditHospitalFloorComponent } from './edit-hospital-floor.component';

describe('EditHospitalFloorComponent', () => {
  let component: EditHospitalFloorComponent;
  let fixture: ComponentFixture<EditHospitalFloorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditHospitalFloorComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditHospitalFloorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
