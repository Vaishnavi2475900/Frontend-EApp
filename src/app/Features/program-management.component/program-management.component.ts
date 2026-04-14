import { Component, OnInit } from '@angular/core';
import { Program } from '../../Models/program.Models';
import { ProgramService } from '../../services/program.services';
 
@Component({
  selector: 'app-program-management',
  standalone: false,
  templateUrl: './program-management.component.html',
  styleUrls: ['./program-management.component.css']
})
export class ProgramManagementComponent implements OnInit {
 
  programList: Program[] = [];
 
  program: Program = {
    programID: 0,
    name: '',
    description: '',
    durationWeeks: '',
    status: 'Active'
  };
 
  constructor(private programService: ProgramService) {}
 
  ngOnInit(): void {
    this.loadPrograms();
  }
 
  loadPrograms() {
    this.programService.getPrograms().subscribe(data => {
      this.programList = data;
    });
  }
 
  addProgram() {
    this.programService.addProgram(this.program).subscribe(() => {
      this.loadPrograms();
      this.clearForm();
    });
  }
 
  updateProgram() {
    this.programService.updateProgram(this.program).subscribe(() => {
      this.loadPrograms();
      this.clearForm();
    });
  }
 
  deleteProgram(id: number) {
    this.programService.deleteProgram(id).subscribe(() => {
      this.loadPrograms();
    });
  }
 
  editProgram(p: Program) {
    this.program = { ...p };
  }
 
  clearForm() {
    this.program = {
      programID: 0,
      name: '',
      description: '',
      durationWeeks: '',
      status: 'Active'
    };
  }
}
 
