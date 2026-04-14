

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Course } from '../Models/course.Model';
 
@Injectable({
  providedIn: 'root'
})
export class StudentCourseService {
 
  private apiUrl = 'https://localhost:5001/api/course';
 
  constructor(private http: HttpClient) {}
 
  getCourses(): Observable<Course[]> {
    return this.http.get<Course[]>(this.apiUrl);
  }
}