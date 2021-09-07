import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { LaboratoryBillComponent } from './laboratory-bill.component';

describe('LaboratoryBillComponent', () => {
  let component: LaboratoryBillComponent;
  let fixture: ComponentFixture<LaboratoryBillComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [LaboratoryBillComponent]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(LaboratoryBillComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
