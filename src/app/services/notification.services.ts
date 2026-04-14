import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import{ Notification } from '../Models/notification.Model';
 
@Injectable({
  providedIn: 'root'
})
export class NotificationService {
 
  apiUrl="http://localhost:5273/api/notification";
 
  constructor(private http:HttpClient) {}
 
  getNotifications():Observable<Notification[]>{
    return this.http.get<Notification[]>(this.apiUrl);
  }
 
  addNotification(notification:Notification):Observable<Notification>{
    return this.http.post<Notification>(`${this.apiUrl}/add`,notification);
  }
 
  sendNotification(notification:Notification):Observable<Notification>{
    return this.http.post<Notification>(`${this.apiUrl}/send`,notification);
  }
 
  deleteNotification(notification:Notification):Observable<any>{
    return this.http.delete(this.apiUrl,{body:notification});
  }
 
}
 
