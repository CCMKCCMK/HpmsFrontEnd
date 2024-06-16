import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PoPaymentComponent } from './po-payment.component';

describe('PoPaymentComponent', () => {
  let component: PoPaymentComponent;
  let fixture: ComponentFixture<PoPaymentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PoPaymentComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PoPaymentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
