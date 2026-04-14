import { Component, OnInit } from '@angular/core';
import { Submission } from '../../Models/submission.Model';
import { SubmissionService } from '../../services/submission.services';
 
@Component({
  selector: 'app-submission-management',
    standalone: false,
  templateUrl: './submission-management.component.html',
  styleUrls: ['./submission-management.component.css']
})
export class SubmissionManagementComponent implements OnInit {
 
  submissionList: Submission[] = [];
 
  submission: Submission = {
    submissionID: 0,
    assessmentID: 0,
    studentID: 0,
    submittedDate: new Date(),
    score: 0,
    feedback: ''
  };
 
  constructor(private submissionService: SubmissionService) {}
 
  ngOnInit(): void {
    this.loadSubmissions();
  }
 
  loadSubmissions() {
    this.submissionService.getSubmissions().subscribe(data => {
      this.submissionList = data;
    });
  }
  
addSubmission() {
    this.submissionService.addSubmission(this.submission).subscribe(() => {
      this.loadSubmissions();
      this.clearForm(); // Reset form after adding
    });
  }
  clearForm() {
    throw new Error('Method not implemented.');
  }

  editSubmission(s: Submission) {
    this.submission = {...s};
  }
 
  updateSubmission() {
    this.submissionService.updateSubmission(this.submission).subscribe(() => {
      this.loadSubmissions();
    });
  }
 
}
 