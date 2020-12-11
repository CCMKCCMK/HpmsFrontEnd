import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewMedicalTestsComponent } from './view-medical-tests.component';

describe('ViewMedicalTestsComponent', () => {
  let component: ViewMedicalTestsComponent;
  let fixture: ComponentFixture<ViewMedicalTestsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ViewMedicalTestsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewMedicalTestsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
