import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DischargeBillMasterComponent } from './discharge-bill-master.component';

describe('DischargeBillMasterComponent', () => {
  let component: DischargeBillMasterComponent;
  let fixture: ComponentFixture<DischargeBillMasterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DischargeBillMasterComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DischargeBillMasterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
