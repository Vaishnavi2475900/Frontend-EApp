import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Submission } from '../Models/submission.Model';
 
@Injectable({
  providedIn: 'root'
})
export class StudentSubmissionService {
 
  private apiUrl = 'http://localhost:5273/api/submission';
 
  constructor(private http: HttpClient) {}
 
  // GET ALL
  getSubmissions(): Observable<Submission[]> {
    return this.http.get<Submission[]>(this.apiUrl);
  }
 
  // GET BY ID
  getSubmission(id: number): Observable<Submission> {
    return this.http.get<Submission>(`${this.apiUrl}/${id}`);
  }
 
  // SUBMIT ASSIGNMENT (POST)
  submitAssignment(data: Submission): Observable<Submission> {
    return this.http.post<Submission>(this.apiUrl, data);
  }
}