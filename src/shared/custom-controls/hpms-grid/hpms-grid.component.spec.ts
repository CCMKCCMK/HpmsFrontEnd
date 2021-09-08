import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { HpmsGridComponent } from './hpms-grid.component';

describe('HpmsGridComponent', () => {
  let component: HpmsGridComponent;
  let fixture: ComponentFixture<HpmsGridComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ HpmsGridComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(HpmsGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
