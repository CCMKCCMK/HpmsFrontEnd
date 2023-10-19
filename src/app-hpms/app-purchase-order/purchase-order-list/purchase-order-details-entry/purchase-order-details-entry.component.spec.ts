import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PurchaseOrderDetailsEntryComponent } from './purchase-order-details-entry.component';

describe('PurchaseOrderDetailsEntryComponent', () => {
  let component: PurchaseOrderDetailsEntryComponent;
  let fixture: ComponentFixture<PurchaseOrderDetailsEntryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PurchaseOrderDetailsEntryComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PurchaseOrderDetailsEntryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
