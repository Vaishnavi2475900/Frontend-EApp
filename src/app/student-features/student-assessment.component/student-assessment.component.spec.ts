import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentAssessmentComponent } from './student-assessment.component';

describe('StudentAssessmentComponent', () => {
  let component: StudentAssessmentComponent;
  let fixture: ComponentFixture<StudentAssessmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [StudentAssessmentComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(StudentAssessmentComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
