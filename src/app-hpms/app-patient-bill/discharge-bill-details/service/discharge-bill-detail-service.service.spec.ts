import { TestBed } from '@angular/core/testing';

import { DischargeBillDetailServiceService } from './discharge-bill-detail-service.service';

describe('DischargeBillDetailServiceService', () => {
  let service: DischargeBillDetailServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DischargeBillDetailServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
