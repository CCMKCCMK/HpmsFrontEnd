import { TestBed } from '@angular/core/testing';

import { LoaderService } from './loader.service';

describe('LoaderService', () => {
  let service: LoaderService;
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [LoaderService] });
    service = TestBed.get(LoaderService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should show loader', () => {
    let isVisible = false;
    service.displayLoader$.subscribe(value => {
      isVisible = value;
    });
    service.show();
    expect(isVisible).toBeTruthy();
  });

  it('should hide loader', () => {
    let isVisible = true;
    service.displayLoader$.subscribe(value => {
      isVisible = value;
    });
    service.httpCallCount = 1;
    service.hide();
    expect(isVisible).toBeFalsy();
  });

  it('should not hide loader', () => {
    let isVisible = true;
    service.displayLoader$.subscribe(value => {
      isVisible = value;
    });
    service.httpCallCount = 2;
    service.hide();
    expect(isVisible).toBeFalsy();
  });
});
