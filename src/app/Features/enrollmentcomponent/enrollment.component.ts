import { Component, OnInit } from '@angular/core';
import { EnrollmentService } from '../../services/enrollment.services';
import { Enrollment } from '../../Models/enrollment.Model';
 
@Component({
  selector: 'app-enrollment',
  standalone: false,
  templateUrl: './enrollment.component.html',
  styleUrls: ['./enrollment.component.css']
})
 
export class EnrollmentComponent implements OnInit {
 
  enrollments: Enrollment[] = [];
 
  enrollment: Enrollment = {
    courseID: 0,
    studentID: 0,
    enrolledDate: new Date(),
    status: 'Active'
  };
 
  constructor(private enrollmentService: EnrollmentService) {}
 
  ngOnInit() : void{
    this.loadEnrollments(); 
    // this.enrollmentService.getEnrollments()
    //   .subscribe(data => {
    //     console.log(data);
    //     this.enrollments = data;
    //   });
         
    // enrollmentID:3, 
    // courseID: 2,
    // studentID: 3,
    // enrolledDate: new Date(),
    // status: 'Active'
    //      }
    
  
  }
 
  loadEnrollments() {
 
    this.enrollmentService.getEnrollments()
      .subscribe(data => {
        console.log(data);
        this.enrollments = data;
      });
 
  }
  addEnrollment() {
 
  this.enrollmentService.addEnrollment(this.enrollment)
    .subscribe(res => {
 
      // reload table data from backend
      this.loadEnrollments();
 
      // clear form
      this.enrollment = {
        courseID: 0,
        studentID: 0,
        enrolledDate: new Date(),
        status: 'Active'
      };
 
    });
 
}
 
  submitForm() {
 
    // Convert string date to Date object
    const enrollmentData = {
      ...this.enrollment,
      enrolledDate: new Date(this.enrollment.enrolledDate)
    };

    this.enrollmentService.addEnrollment(enrollmentData)
      .subscribe(res => {
 
        alert("Enrollment Created");
 
        this.loadEnrollments();
 
        this.enrollment = {
          courseID: 0,
          studentID: 0,
          enrolledDate: new Date(),
          status: 'Active'
        };
 
      });
 
  }
 
  deleteEnrollment(id: number) {
 
    this.enrollmentService.deleteEnrollment(id)
      .subscribe(() => {
        this.loadEnrollments();
      });
 
  }
 
}
 