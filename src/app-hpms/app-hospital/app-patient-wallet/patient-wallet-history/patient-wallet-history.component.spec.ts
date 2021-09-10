import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientWalletHistoryComponent } from './patient-wallet-history.component';

describe('PatientWalletHistoryComponent', () => {
  let component: PatientWalletHistoryComponent;
  let fixture: ComponentFixture<PatientWalletHistoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PatientWalletHistoryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PatientWalletHistoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
