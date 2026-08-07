import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrescriptionDataComponent } from './prescription-data.component';

describe('PrescriptionDataComponent', () => {
  let component: PrescriptionDataComponent;
  let fixture: ComponentFixture<PrescriptionDataComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PrescriptionDataComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrescriptionDataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
