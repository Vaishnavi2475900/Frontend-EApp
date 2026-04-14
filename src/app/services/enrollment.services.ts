import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Enrollment } from '../Models/enrollment.Model';
 
@Injectable({
  providedIn: 'root'
})
 
export class EnrollmentService {
 
  private apiUrl = 'http://localhost:5273/api/Enrollment';
 
  constructor(private http: HttpClient) {}
 
  // GET all
  getEnrollments(): Observable<Enrollment[]> {
     //this.http.get<Enrollment[]>(this.apiUrl).subscribe(data => {console.log(data);});
     return this.http.get<Enrollment[]>(this.apiUrl);
  }
 
  // GET by id
  getEnrollment(id: number): Observable<Enrollment> {
    return this.http.get<Enrollment>(`${this.apiUrl}/${id}`);
  }
 
  // CREATE
  addEnrollment(enrollment: Enrollment): Observable<Enrollment> {
    return this.http.post<Enrollment>(this.apiUrl, enrollment);
  }
 
  // UPDATE
  updateEnrollment(enrollment: Enrollment): Observable<Enrollment> {
    return this.http.put<Enrollment>(this.apiUrl, enrollment);
  }
 
  // DELETE
  deleteEnrollment(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
 
}
 