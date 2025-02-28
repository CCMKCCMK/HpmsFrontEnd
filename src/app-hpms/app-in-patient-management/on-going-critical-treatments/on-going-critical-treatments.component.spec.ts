import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OnGoingCriticalTreatmentsComponent } from './on-going-critical-treatments.component';

describe('OnGoingCriticalTreatmentsComponent', () => {
  let component: OnGoingCriticalTreatmentsComponent;
  let fixture: ComponentFixture<OnGoingCriticalTreatmentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OnGoingCriticalTreatmentsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OnGoingCriticalTreatmentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
