import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { SlidingModalComponent } from './sliding-modal.component';

describe('SlidingModalComponent', () => {
  let component: SlidingModalComponent;
  let fixture: ComponentFixture<SlidingModalComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ SlidingModalComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SlidingModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
