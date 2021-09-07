import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { BookingResultsComponent } from './booking-results.component';

describe('BookingResultsComponent', () => {
  let component: BookingResultsComponent;
  let fixture: ComponentFixture<BookingResultsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ BookingResultsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BookingResultsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
