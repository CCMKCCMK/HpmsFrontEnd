import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DentalTeethStructureComponent } from './dental-teeth-structure.component';

describe('DentalTeethStructureComponent', () => {
  let component: DentalTeethStructureComponent;
  let fixture: ComponentFixture<DentalTeethStructureComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DentalTeethStructureComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DentalTeethStructureComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
