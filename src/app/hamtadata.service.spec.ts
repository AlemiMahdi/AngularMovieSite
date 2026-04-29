import { TestBed } from '@angular/core/testing';

import { HamtadataService } from './hamtadata.service';

describe('HamtadataService', () => {
  let service: HamtadataService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HamtadataService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
