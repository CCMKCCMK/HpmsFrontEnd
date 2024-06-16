import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PoReceiptLayoutComponent } from './po-receipt-layout.component';

describe('PoReceiptLayoutComponent', () => {
  let component: PoReceiptLayoutComponent;
  let fixture: ComponentFixture<PoReceiptLayoutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PoReceiptLayoutComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PoReceiptLayoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
