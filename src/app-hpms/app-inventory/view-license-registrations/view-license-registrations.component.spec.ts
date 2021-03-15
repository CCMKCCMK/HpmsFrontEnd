import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewLicenseRegistrationsComponent } from './view-license-registrations.component';

describe('ViewLicenseRegistrationsComponent', () => {
  let component: ViewLicenseRegistrationsComponent;
  let fixture: ComponentFixture<ViewLicenseRegistrationsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewLicenseRegistrationsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewLicenseRegistrationsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
