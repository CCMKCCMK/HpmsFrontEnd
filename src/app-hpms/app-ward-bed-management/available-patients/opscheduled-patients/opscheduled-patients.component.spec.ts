import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OpscheduledPatientsComponent } from './opscheduled-patients.component';

describe('OpscheduledPatientsComponent', () => {
  let component: OpscheduledPatientsComponent;
  let fixture: ComponentFixture<OpscheduledPatientsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OpscheduledPatientsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OpscheduledPatientsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
