import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditOnGoingCriticalTreatmentsComponent } from './edit-on-going-critical-treatments.component';

describe('EditOnGoingCriticalTreatmentsComponent', () => {
  let component: EditOnGoingCriticalTreatmentsComponent;
  let fixture: ComponentFixture<EditOnGoingCriticalTreatmentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditOnGoingCriticalTreatmentsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditOnGoingCriticalTreatmentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
