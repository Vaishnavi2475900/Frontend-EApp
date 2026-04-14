import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Module } from '../Models/module.Model';
 
@Injectable({
  providedIn: 'root'
})
export class ModuleService {
 
  private apiUrl = "http://localhost:5273/api/module";
 
  constructor(private http: HttpClient) {}
 
  getModules(): Observable<Module[]> {
    return this.http.get<Module[]>(this.apiUrl);
  }
 
  addModule(module: Module): Observable<Module> {
    return this.http.post<Module>(this.apiUrl, module);
  }
 
  updateModule(module: Module): Observable<Module> {
    return this.http.put<Module>(this.apiUrl, module);
  }
 
}
 