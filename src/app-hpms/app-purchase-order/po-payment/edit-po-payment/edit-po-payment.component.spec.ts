import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditPoPaymentComponent } from './edit-po-payment.component';

describe('EditPoPaymentComponent', () => {
  let component: EditPoPaymentComponent;
  let fixture: ComponentFixture<EditPoPaymentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditPoPaymentComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditPoPaymentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
