import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RegisterPharmacyDetailComponent } from './register-pharmacy-detail.component';

describe('RegisterPharmacyDetailComponent', () => {
  let component: RegisterPharmacyDetailComponent;
  let fixture: ComponentFixture<RegisterPharmacyDetailComponent>;

  beforeEach(async(() => {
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
