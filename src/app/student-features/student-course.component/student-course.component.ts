import { Component, OnInit } from '@angular/core';
import { StudentCourseService } from '../../student-services/student-course.services';
import { Course } from './../../Models/course.Model';
 
@Component({
  selector: 'app-student-course',
  standalone: false,
  templateUrl: './student-course.component.html',
  styleUrls: ['./student-course.component.css']
})
export class StudentCourseComponent implements OnInit {
 
  courses: Course[] = [];
 
  constructor(private service: StudentCourseService) {}
 
  ngOnInit(): void {
    this.loadCourses();
  }
 
  loadCourses() {
    this.service.getCourses().subscribe(data => {
      this.courses = data;
    });
  }
}
 