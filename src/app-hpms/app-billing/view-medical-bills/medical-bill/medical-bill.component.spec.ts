import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { MedicalBillComponent } from './medical-bill.component';

describe('CreateMedicalBillComponent', () => {
  let component: MedicalBillComponent;
  let fixture: ComponentFixture<MedicalBillComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [MedicalBillComponent]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MedicalBillComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
