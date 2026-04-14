import { Component, OnInit } from '@angular/core';
import { StudentAssessmentServices } from '../../student-services/student-assessment.services';
import { Assessment } from '../../Models/assessment.Model';
 
@Component({
  selector: 'app-student-assessment',
  standalone: false,
  templateUrl: './student-assessment.component.html',
  styleUrls: ['./student-assessment.component.css']
})
export class StudentAssessmentComponent implements OnInit {
 
  assessmentList: Assessment[] = [];
 
  constructor(private service: StudentAssessmentServices) {}
 
  ngOnInit(): void {
    this.loadAssessments();
  }
 
  loadAssessments() {
    this.service.getAssessments().subscribe(data => {
      this.assessmentList = data;
    });
  }
}