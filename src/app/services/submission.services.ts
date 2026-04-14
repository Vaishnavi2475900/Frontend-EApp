import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Submission } from '../Models/submission.Model';
 
@Injectable({
  providedIn: 'root'
})
export class SubmissionService {
 
  private apiUrl = 'http://localhost:5273/api/submission';
 
  constructor(private http: HttpClient) {}
 
  getSubmissions(): Observable<Submission[]> {
    return this.http.get<Submission[]>(this.apiUrl);
  }
 
  addSubmission(submission: Submission): Observable<Submission> {
    return this.http.post<Submission>(this.apiUrl, submission);
  }
  updateSubmission(submission: Submission): Observable<Submission> {
    return this.http.put<Submission>(this.apiUrl, submission);
  }
 
}
