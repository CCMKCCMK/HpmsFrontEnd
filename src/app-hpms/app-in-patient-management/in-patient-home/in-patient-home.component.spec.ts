import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InPatientHomeComponent } from './in-patient-home.component';

describe('InPatientHomeComponent', () => {
  let component: InPatientHomeComponent;
  let fixture: ComponentFixture<InPatientHomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InPatientHomeComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InPatientHomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
