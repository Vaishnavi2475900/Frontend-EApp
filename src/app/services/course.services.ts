import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Course } from '../Models/course.Model';
 
@Injectable({
  providedIn: 'root'
})
export class CourseService {
 
  private apiUrl = 'http://localhost:5273/api/course';
 
  constructor(private http: HttpClient) {}
 
  getCourses(): Observable<Course[]> {
    return this.http.get<Course[]>(this.apiUrl);
  }
 
  addCourse(course: Course): Observable<Course> {
    return this.http.post<Course>(this.apiUrl, course);
  }
 
  updateCourse(course: Course): Observable<Course> {
    return this.http.put<Course>(this.apiUrl, course);
  }
 
  deleteCourse(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
 