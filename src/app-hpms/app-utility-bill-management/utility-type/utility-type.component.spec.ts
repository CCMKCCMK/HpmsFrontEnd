import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UtilityTypeComponent } from './utility-type.component';

describe('UtilityTypeComponent', () => {
  let component: UtilityTypeComponent;
  let fixture: ComponentFixture<UtilityTypeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UtilityTypeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UtilityTypeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
