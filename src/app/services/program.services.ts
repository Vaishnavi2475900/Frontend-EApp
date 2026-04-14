import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Program } from '../Models/program.Models';
 
@Injectable({
  providedIn: 'root'
})
export class ProgramService {
 
  private apiUrl = 'http://localhost:5273/api/programdata';
 
  constructor(private http: HttpClient) { }
 
  getPrograms(): Observable<Program[]> {
    return this.http.get<Program[]>(this.apiUrl);
  }
 
  addProgram(program: Program): Observable<Program> {
    return this.http.post<Program>(this.apiUrl, program);
  }
 
  updateProgram(program: Program): Observable<Program> {
    return this.http.put<Program>(this.apiUrl, program);
  }
 
  deleteProgram(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
 
