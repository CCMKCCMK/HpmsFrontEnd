import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UtilityTransfersComponent } from './utility-transfers.component';

describe('UtilityTransfersComponent', () => {
  let component: UtilityTransfersComponent;
  let fixture: ComponentFixture<UtilityTransfersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UtilityTransfersComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UtilityTransfersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
