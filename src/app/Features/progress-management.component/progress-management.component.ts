import { Component, OnInit } from '@angular/core';
import{ Progress } from '../../Models/progress.Model';
import{ ProgressService } from '../../services/progress.services';
 
@Component({
  selector: 'app-progress-management',
  standalone: false,
  templateUrl: './progress-management.component.html',
  styleUrls: ['./progress-management.component.css']
})
 
export class ProgressManagementComponent implements OnInit {
 
  progressList: Progress[] = [];
 
  progress: Progress = {
    progressID: 0,
    enrollmentID: 0,
    completionPercentage: 0,
    lasUpdated: new Date()
  };
 
  constructor(private progressService: ProgressService) {}
 
  ngOnInit(): void {
    this.loadProgress();
  }
 
  loadProgress() {
    this.progressService.getProgress().subscribe(data => {
      console.log(data);  
      this.progressList = data;
    });
  }
 
  addProgress() {
    this.progressService.addProgress(this.progress).subscribe(() => {
      this.loadProgress();
    });
  }
 
  updateProgress() {
    this.progressService.updateProgress(this.progress).subscribe(() => {
      this.loadProgress();
    });
  }
 
}
 
