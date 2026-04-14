import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Attendance } from '../Models/attendance.Model';
 
@Injectable({
providedIn: 'root'
})
export class AttendanceService {
 
apiUrl = "http://localhost:5273/api/Attendance";
 
constructor(private http: HttpClient) { }
 
getAttendance():Observable<Attendance[]>{
return this.http.get<Attendance[]>(this.apiUrl);
}
 
addAttendance(data:Attendance){
return this.http.post(this.apiUrl,data);
}
 
updateAttendance(data:Attendance){
return this.http.put(this.apiUrl,data);
}
 
deleteAttendance(id:number){
return this.http.delete(this.apiUrl + "/" + id);
}
 
}
 