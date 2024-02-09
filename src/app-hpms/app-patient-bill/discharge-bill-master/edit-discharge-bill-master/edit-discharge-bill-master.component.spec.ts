import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditDischargeBillMasterComponent } from './edit-discharge-bill-master.component';

describe('EditDischargeBillMasterComponent', () => {
  let component: EditDischargeBillMasterComponent;
  let fixture: ComponentFixture<EditDischargeBillMasterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditDischargeBillMasterComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditDischargeBillMasterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
