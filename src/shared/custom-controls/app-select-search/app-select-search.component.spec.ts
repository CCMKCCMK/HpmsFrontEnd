import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AppSelectSearchComponent } from './app-select-search.component';

describe('AppSelectSearchComponent', () => {
  let component: AppSelectSearchComponent;
  let fixture: ComponentFixture<AppSelectSearchComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AppSelectSearchComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AppSelectSearchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
