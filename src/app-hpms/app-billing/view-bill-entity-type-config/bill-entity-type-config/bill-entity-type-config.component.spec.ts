import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BillEntityTypeConfigComponent } from './bill-entity-type-config.component';

describe('BillEntityTypeConfigComponent', () => {
  let component: BillEntityTypeConfigComponent;
  let fixture: ComponentFixture<BillEntityTypeConfigComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BillEntityTypeConfigComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BillEntityTypeConfigComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
