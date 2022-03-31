import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditHospitalBlockComponent } from './edit-hospital-block.component';

describe('EditHospitalBlockComponent', () => {
  let component: EditHospitalBlockComponent;
  let fixture: ComponentFixture<EditHospitalBlockComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditHospitalBlockComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditHospitalBlockComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
