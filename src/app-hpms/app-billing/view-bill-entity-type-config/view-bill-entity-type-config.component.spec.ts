import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewBillEntityTypeConfigComponent } from './view-bill-entity-type-config.component';

describe('ViewBillEntityTypeConfigComponent', () => {
  let component: ViewBillEntityTypeConfigComponent;
  let fixture: ComponentFixture<ViewBillEntityTypeConfigComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewBillEntityTypeConfigComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewBillEntityTypeConfigComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
