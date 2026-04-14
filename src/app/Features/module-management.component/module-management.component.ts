import { Component, OnInit } from '@angular/core';
import { Module } from '../../Models/module.Model';
import { ModuleService } from '../../services/module.services';
 
@Component({
  selector: 'app-module-management',
  standalone: false,
  templateUrl: './module-management.component.html',
  styleUrls: ['./module-management.component.css']
})
export class ModuleManagementComponent implements OnInit {
 
  moduleList: Module[] = [];
 
  module: Module = {
    moduleID: 0,
    courseID: 0,
    name: '',
    sequenceOrder: '',
    learningObjective: ''
  };
 
  constructor(private moduleService: ModuleService) {}
 
  ngOnInit(): void {
    this.loadModules();
  }
 
  loadModules() {
    this.moduleService.getModules().subscribe(data => {
      this.moduleList = data;
    });
  }
 
  addModule() {
    this.moduleService.addModule(this.module).subscribe(() => {
      this.loadModules();
    });
  }
 
  editModule(m: Module) {
    this.module = { ...m };
  }
 
  updateModule() {
    this.moduleService.updateModule(this.module).subscribe(() => {
      this.loadModules();
    });
  }
 
}
 