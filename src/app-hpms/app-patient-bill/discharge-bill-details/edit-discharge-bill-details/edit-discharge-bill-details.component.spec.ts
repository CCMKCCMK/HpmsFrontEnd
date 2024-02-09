import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditDischargeBillDetailsComponent } from './edit-discharge-bill-details.component';

describe('EditDischargeBillDetailsComponent', () => {
  let component: EditDischargeBillDetailsComponent;
  let fixture: ComponentFixture<EditDischargeBillDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditDischargeBillDetailsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditDischargeBillDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
