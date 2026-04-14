import { Component } from '@angular/core';
 
@Component({
  selector: 'app-admin-dashboard',
  standalone: false,
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent {
 
  // Dashboard counts (can later connect to backend services)
 
  programCount: number = 0;
  courseCount: number = 0;
  moduleCount: number = 0;
  enrollmentCount: number = 0;
  attendanceCount: number = 0;
  contentCount: number = 0;
  reportCount: number = 0;
  progressCount: number = 0;
  notificationCount: number = 0;
  assessmentCount: number = 0;
  submissionCount: number = 0;

showProfile = false;
 
  toggleProfile(){
    this.showProfile = !this.showProfile;
  }
 
 constructor() {}
 
  ngOnInit(): void {
 
    // temporary sample data
 
    this.programCount = 5;
    this.courseCount = 8;
    this.moduleCount = 12;
    this.enrollmentCount = 20;
    this.attendanceCount = 15;
    this.contentCount = 9;
    this.reportCount = 4;
    this.progressCount = 7;
    this.notificationCount = 3;
    this.assessmentCount = 6;
    this.submissionCount = 10;
 
  }
 
}