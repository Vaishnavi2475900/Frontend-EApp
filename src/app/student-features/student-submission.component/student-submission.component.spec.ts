import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentSubmissionComponent } from './student-submission.component';

describe('StudentSubmissionComponent', () => {
  let component: StudentSubmissionComponent;
  let fixture: ComponentFixture<StudentSubmissionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [StudentSubmissionComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(StudentSubmissionComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
