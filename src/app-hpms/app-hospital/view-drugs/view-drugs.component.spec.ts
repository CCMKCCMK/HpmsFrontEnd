import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { ViewDrugsComponent } from './view-drugs.component';

describe('ViewDrugsComponent', () => {
  let component: ViewDrugsComponent;
  let fixture: ComponentFixture<ViewDrugsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ViewDrugsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewDrugsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
