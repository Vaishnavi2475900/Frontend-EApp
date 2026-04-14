import { TestBed } from '@angular/core/testing';

import { AcademicReportService } from './academic-report.services';

describe('AcademicReportServices', () => {
  let service: AcademicReportService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AcademicReportService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
