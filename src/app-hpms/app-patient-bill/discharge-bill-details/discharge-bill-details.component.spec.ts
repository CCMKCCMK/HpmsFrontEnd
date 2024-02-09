import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DischargeBillDetailsComponent } from './discharge-bill-details.component';

describe('DischargeBillDetailsComponent', () => {
  let component: DischargeBillDetailsComponent;
  let fixture: ComponentFixture<DischargeBillDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DischargeBillDetailsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DischargeBillDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
