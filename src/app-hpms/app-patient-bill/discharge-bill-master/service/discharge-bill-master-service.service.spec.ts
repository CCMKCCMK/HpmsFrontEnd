import { TestBed } from '@angular/core/testing';

import { DischargeBillMasterServiceService } from './discharge-bill-master-service.service';

describe('DischargeBillMasterServiceService', () => {
  let service: DischargeBillMasterServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DischargeBillMasterServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
