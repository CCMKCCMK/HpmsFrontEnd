import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HospitalBlockComponent } from './hospital-block.component';

describe('HospitalBlockComponent', () => {
  let component: HospitalBlockComponent;
  let fixture: ComponentFixture<HospitalBlockComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HospitalBlockComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HospitalBlockComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
