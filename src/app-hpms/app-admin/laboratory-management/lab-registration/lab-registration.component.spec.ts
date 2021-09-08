import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { LabRegistrationComponent } from './lab-registration.component';

describe('LabRegistrationComponent', () => {
  let component: LabRegistrationComponent;
  let fixture: ComponentFixture<LabRegistrationComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ LabRegistrationComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(LabRegistrationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
