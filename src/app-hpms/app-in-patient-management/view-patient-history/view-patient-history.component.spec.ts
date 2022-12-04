import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { ViewPatientHistoryComponent } from './view-patient-history.component';

describe('ViewPatientHistoryComponent', () => {
  let component: ViewPatientHistoryComponent;
  let fixture: ComponentFixture<ViewPatientHistoryComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ViewPatientHistoryComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewPatientHistoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
