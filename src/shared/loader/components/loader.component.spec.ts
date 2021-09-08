import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';

import { LoaderComponent } from './loader.component';
import { LoaderService } from '../services/loader.service';

describe('LoaderComponent', () => {
  let component: LoaderComponent;
  let fixture: ComponentFixture<LoaderComponent>;
  let service: LoaderService;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [LoaderComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [LoaderService]
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(LoaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    service = TestBed.get(LoaderService);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show loader', () => {
    service.loaderState$.next(true);
    component.ngOnInit();
    expect(component._isVisible).toBeTruthy();
  });

  it('should unsubscribe loader', () => {
    component.ngOnDestroy();
    expect(component.loaderSubscription.closed).toBeTruthy();
  });
});
