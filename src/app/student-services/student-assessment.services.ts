import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Assessment } from '../Models/assessment.Model';
 
@Injectable({
  providedIn: 'root'
})
export class StudentAssessmentServices {
 
  private apiUrl = 'https://localhost:5001/api/assessment';
 
  constructor(private http: HttpClient) {}
 
  getAssessments(): Observable<Assessment[]> {
    return this.http.get<Assessment[]>(this.apiUrl);
  }
 
  getAssessmentById(id: number): Observable<Assessment> {
    return this.http.get<Assessment>(`${this.apiUrl}/${id}`);
  }
}