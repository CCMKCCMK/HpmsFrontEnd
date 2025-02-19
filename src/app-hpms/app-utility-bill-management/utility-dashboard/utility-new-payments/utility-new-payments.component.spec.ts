import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UtilityNewPaymentsComponent } from './utility-new-payments.component';

describe('UtilityNewPaymentsComponent', () => {
  let component: UtilityNewPaymentsComponent;
  let fixture: ComponentFixture<UtilityNewPaymentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UtilityNewPaymentsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UtilityNewPaymentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
