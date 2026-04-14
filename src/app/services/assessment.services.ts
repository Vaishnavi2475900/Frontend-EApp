import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Assessment } from '../Models/assessment.Model';  
 
@Injectable({
  providedIn: 'root'
})
export class AssessmentService {
 
  private apiUrl = 'http://localhost:5273/api/assessment';
 
  constructor(private http: HttpClient) {}
 
  getAssessments(): Observable<Assessment[]> {
    return this.http.get<Assessment[]>(this.apiUrl);
  }
 
  addAssessment(assessment: Assessment): Observable<Assessment> {
    return this.http.post<Assessment>(this.apiUrl, assessment);
  }
 
  updateAssessment(assessment: Assessment): Observable<Assessment> {
    return this.http.put<Assessment>(this.apiUrl, assessment);
  }
 
  deleteAssessment(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
 
