import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LicenseEntriesComponent } from './license-entries.component';

describe('LicenseEntriesComponent', () => {
  let component: LicenseEntriesComponent;
  let fixture: ComponentFixture<LicenseEntriesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LicenseEntriesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LicenseEntriesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
