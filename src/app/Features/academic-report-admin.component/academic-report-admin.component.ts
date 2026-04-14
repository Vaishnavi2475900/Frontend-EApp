import { Component, OnInit } from '@angular/core';
import { AcademicReportService } from '../../services/academic-report.services';
import { AcademicReport } from '../../Models/academic-report.Model';
 
@Component({
  selector: 'app-academic-report-admin',
  standalone: false,
  templateUrl: './academic-report-admin.component.html',
  styleUrls: ['./academic-report-admin.component.css']
})
 
export class AcademicReportAdminComponent implements OnInit {
 
  reports: AcademicReport[] = [];
 
  report: AcademicReport = {
    reportID: 0,
    scope: '',
    metrics: 0,
    generatedDate: new Date()
  };
 
  constructor(private reportService: AcademicReportService) {}
 
  ngOnInit(): void {
    this.loadReports();
  }
 
  loadReports() {
    this.reportService.getReports().subscribe(data => {
      this.reports = data;
    });
  }
 
  addReport() {
    this.reportService.generateReport(this.report).subscribe(() => {
      this.loadReports();
    });
  }
 
  deleteReport(id: number) {
    this.reportService.deleteReport(id).subscribe(() => {
      this.loadReports();
    });
  }
 
}
 
