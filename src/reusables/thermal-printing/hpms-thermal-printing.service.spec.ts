import { TestBed } from '@angular/core/testing';

import { HpmsThermalPrintingService } from './hpms-thermal-printing.service';

describe('HpmsThermalPrintingService', () => {
  let service: HpmsThermalPrintingService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HpmsThermalPrintingService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
