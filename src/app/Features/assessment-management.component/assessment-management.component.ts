import { Component, OnInit } from '@angular/core';
import { Assessment } from '../../Models/assessment.Model';
import { AssessmentService } from '../../services/assessment.services';
 
@Component({
  selector: 'app-assessment-management',
  standalone: false,
  templateUrl: './assessment-management.component.html',
  styleUrls: ['./assessment-management.component.css']
})
export class AssessmentManagementComponent implements OnInit {
 
  assessmentList: Assessment[] = [];
 
  assessment: Assessment = {
    assessmentID: 0,
    courseID: 0,
    type: '',
    maxMarks: 0,
    dueDate: new Date(),
    status: 'Active'
  };
 
  constructor(private assessmentService: AssessmentService) {}
 
  ngOnInit(): void {
    this.loadAssessments();
  }
 
  loadAssessments() {
    this.assessmentService.getAssessments().subscribe(data => {
      this.assessmentList = data;
    });
  }
 
  addAssessment() {
    this.assessmentService.addAssessment(this.assessment).subscribe(() => {
      this.loadAssessments();
    });
  }
 
  updateAssessment() {
    this.assessmentService.updateAssessment(this.assessment).subscribe(() => {
      this.loadAssessments();
    });
  }
 
  deleteAssessment(id: number) {
    this.assessmentService.deleteAssessment(id).subscribe(() => {
      this.loadAssessments();
    });
  }
 
}
 
