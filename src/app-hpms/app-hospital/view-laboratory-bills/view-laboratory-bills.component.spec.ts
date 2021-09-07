import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { ViewLaboratoryBillsComponent } from './view-laboratory-bills.component';

describe('ViewLaboratoryBillsComponent', () => {
  let component: ViewLaboratoryBillsComponent;
  let fixture: ComponentFixture<ViewLaboratoryBillsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ViewLaboratoryBillsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewLaboratoryBillsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
