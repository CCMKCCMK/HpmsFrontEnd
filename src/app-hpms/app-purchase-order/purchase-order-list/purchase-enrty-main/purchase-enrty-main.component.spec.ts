import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PurchaseEnrtyMainComponent } from './purchase-enrty-main.component';

describe('PurchaseEnrtyMainComponent', () => {
  let component: PurchaseEnrtyMainComponent;
  let fixture: ComponentFixture<PurchaseEnrtyMainComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PurchaseEnrtyMainComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PurchaseEnrtyMainComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
