import { Component, OnInit } from '@angular/core';
import { StudentSubmissionService } from '../../student-services/student-submission.services';
import { Submission } from '../../Models/submission.Model';
 
@Component({
  selector: 'app-student-submission',
  standalone: false,
  templateUrl: './student-submission.component.html',
  styleUrls: ['./student-submission.component.css']
})
export class StudentSubmissionComponent implements OnInit {
 
  submissions: Submission[] = [];
 
  newSubmission: Submission = {
    submissionID: 0,
    assessmentID: 0,
    studentID: 0,
    submittedDate:  new Date(), 
    score: 0,
    feedback: ''
  };
 
  constructor(private service: StudentSubmissionService) {}
 
  ngOnInit(): void {
    this.loadSubmissions();
  }
 
  // 🔄 GET ALL SUBMISSIONS
  loadSubmissions(): void {
    this.service.getSubmissions().subscribe({
      next: (data) => {
        this.submissions = data;
      },
      error: (err) => {
        console.error('Error fetching submissions:', err);
      }
    });
  }
 
  // 🚀 SUBMIT ASSIGNMENT (POST)
  submitAssignment(): void {
 
    // ✅ Convert date to ISO string (backend expects DateTime)
    this.service.submitAssignment(this.newSubmission).subscribe({
      next: (res) => {
        alert('Assignment Submitted ✅');
 
 
        // Reset form after submit
        this.newSubmission = {
          submissionID: 0,
          assessmentID: 0,
          studentID: 0,
          submittedDate:  new Date(),
          score: 0,
          feedback: ''
        };
 
        this.loadSubmissions();
      },
      error: (err) => {
        console.error('Submission failed:', err);
      }
    });
  }
}
 