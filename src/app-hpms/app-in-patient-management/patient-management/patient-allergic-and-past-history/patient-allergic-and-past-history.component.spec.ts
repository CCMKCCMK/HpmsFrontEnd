import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientAllergicAndPastHistoryComponent } from './patient-allergic-and-past-history.component';

describe('PatientAllergicAndPastHistoryComponent', () => {
  let component: PatientAllergicAndPastHistoryComponent;
  let fixture: ComponentFixture<PatientAllergicAndPastHistoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PatientAllergicAndPastHistoryComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PatientAllergicAndPastHistoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
