import { TestBed } from '@angular/core/testing';

import { StudentAssessmentServices } from './student-assessment.services';

describe('StudentAssessmentServices', () => {
  let service: StudentAssessmentServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StudentAssessmentServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
