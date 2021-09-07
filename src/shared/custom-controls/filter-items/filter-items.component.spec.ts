import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { FilterItemsComponent } from './filter-items.component';

describe('FilterItemsComponent', () => {
  let component: FilterItemsComponent;
  let fixture: ComponentFixture<FilterItemsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ FilterItemsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FilterItemsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
