import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Progress } from '../Models/progress.Model';  
 
@Injectable({
  providedIn: 'root'
})
 
export class ProgressService {
 
  apiUrl = "http://localhost:5273/api/progress";
 
  constructor(private http: HttpClient) { }
 
  getProgress(): Observable<Progress[]> {
    return this.http.get<Progress[]>(this.apiUrl);
  }
 
  addProgress(progress: Progress) {
    return this.http.post(this.apiUrl, progress);
  }
 
  updateProgress(progress: Progress) {
    return this.http.put(this.apiUrl, progress);
  }
 
}
 
