import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReturnMedicalBillComponent } from './return-medical-bill.component';

describe('ReturnMedicalBillComponent', () => {
  let component: ReturnMedicalBillComponent;
  let fixture: ComponentFixture<ReturnMedicalBillComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReturnMedicalBillComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReturnMedicalBillComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
