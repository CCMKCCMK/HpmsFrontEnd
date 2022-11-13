import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { ViewMedicalBillsComponent } from './view-medical-bills.component';

describe('ViewMedicalBillsComponent', () => {
  let component: ViewMedicalBillsComponent;
  let fixture: ComponentFixture<ViewMedicalBillsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ViewMedicalBillsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewMedicalBillsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
