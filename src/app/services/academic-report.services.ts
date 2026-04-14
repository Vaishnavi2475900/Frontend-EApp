import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import{ AcademicReport } from '../Models/academic-report.Model';
 
@Injectable({
  providedIn: 'root'
})
export class AcademicReportService {
 
  apiUrl = "http://localhost:5273/api/academicreport";
 
  constructor(private http: HttpClient) { }
 
  getReports(): Observable<AcademicReport[]> {
    return this.http.get<AcademicReport[]>(this.apiUrl);
  }
 
  generateReport(report: AcademicReport) {
    return this.http.post(this.apiUrl, report);
  }
 
  deleteReport(id: number) {
    return this.http.delete(this.apiUrl + "/" + id);
  }
 
}
 