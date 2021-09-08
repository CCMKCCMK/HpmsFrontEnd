import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { RegisterPharmacyDetailComponent } from './register-pharmacy-detail.component';

describe('RegisterPharmacyDetailComponent', () => {
  let component: RegisterPharmacyDetailComponent;
  let fixture: ComponentFixture<RegisterPharmacyDetailComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ RegisterPharmacyDetailComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RegisterPharmacyDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
