import { Component,OnInit } from '@angular/core';
import { Notification } from '../../Models/notification.Model';
import { NotificationService } from '../../services/notification.services';
 
@Component({
  selector:'app-notification-management',
  standalone:false,
  templateUrl:'./notification-management.component.html',
  styleUrls:['./notification-management.component.css']
})
export class NotificationManagementComponent implements OnInit{
 
  notifications:Notification[]=[];
 
  notification:Notification={
    notificationID:0,
    userID:0,
    message:'',
    category:'',
    status:'New',
    createDate:new Date()
  };
 
  constructor(private notificationService:NotificationService){}
 
  ngOnInit():void{
    this.loadNotifications();
  }
 
  loadNotifications(){
    this.notificationService.getNotifications().subscribe(data=>{
      this.notifications=data;
    });
  }
 
  addNotification(){
    this.notificationService.addNotification(this.notification).subscribe(()=>{
      this.loadNotifications();
    });
  }
 
  sendNotification(){
    this.notificationService.sendNotification(this.notification).subscribe(()=>{
      this.loadNotifications();
    });
  }
 
  deleteNotification(n:Notification){
    this.notificationService.deleteNotification(n).subscribe(()=>{
      this.loadNotifications();
    });
  }
 
}
 
