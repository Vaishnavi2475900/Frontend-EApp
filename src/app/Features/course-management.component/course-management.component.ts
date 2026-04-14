import { Component, OnInit } from '@angular/core';
import { Course } from '../../Models/course.Model';
import { CourseService } from '../../services/course.services';
 
@Component({
  selector: 'app-course-management',
  standalone: false,
  templateUrl: './course-management.component.html',
  styleUrls: ['./course-management.component.css']
})
export class CourseManagementComponent implements OnInit {
 
  courseList: Course[] = [];
 
  course: Course = {
    courseID: 0,
    programID: 0,
    name: '',
    description: '',
    creditPoints: 0,
    status: 'Active'
  };
 
  constructor(private courseService: CourseService) {}
 
  ngOnInit(): void {
    this.loadCourses();
  }
 
  loadCourses() {
    this.courseService.getCourses().subscribe(data => {
      this.courseList = data;
    });
  }
 
  addCourse() {
    this.courseService.addCourse(this.course).subscribe(() => {
      this.loadCourses();
    });
  }
 
  editCourse(c: Course) {
    this.course = { ...c };
  }
 
  updateCourse() {
    this.courseService.updateCourse(this.course).subscribe(() => {
      this.loadCourses();
    });
  }
 
  deleteCourse(id: number) {
    this.courseService.deleteCourse(id).subscribe(() => {
      this.loadCourses();
    });
  }
}
 