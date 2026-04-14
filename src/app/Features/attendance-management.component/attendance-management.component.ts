import { Component, OnInit } from '@angular/core';
import { AttendanceService } from '../../services/attendance.services';
import { Attendance } from '../../Models/attendance.Model';
 
@Component({
selector: 'app-attendance-management',
standalone: false,
templateUrl: './attendance-management.component.html',
styleUrls: ['./attendance-management.component.css']
})
export class AttendanceManagementComponent implements OnInit {
 
attendanceList:Attendance[]=[];
attendance:Attendance={
attendanceID:0,
enrollmentID:0,
sessionDate:new Date(),
mode:'',
status:''
}
 
constructor(private service:AttendanceService){}
 
ngOnInit(): void {
this.loadAttendance();
}
 
loadAttendance(){
this.service.getAttendance().subscribe(data=>{
this.attendanceList=data;
});
}
 
addAttendance(){
this.service.addAttendance(this.attendance).subscribe(()=>{
this.loadAttendance();
});
}
 
editAttendance(a:Attendance){
this.attendance=a;
}
 
updateAttendance(){
this.service.updateAttendance(this.attendance).subscribe(()=>{
this.loadAttendance();
});
}
 
deleteAttendance(id:number){
this.service.deleteAttendance(id).subscribe(()=>{
this.loadAttendance();
});
}
 
clearForm(){
this.attendance={
attendanceID:0,
enrollmentID:0,
sessionDate:new Date(),
mode:'',
status:''
}
}
 
}
 