import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageInPatientComponent } from './manage-in-patient.component';

describe('ManageInPatientComponent', () => {
  let component: ManageInPatientComponent;
  let fixture: ComponentFixture<ManageInPatientComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ManageInPatientComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ManageInPatientComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
