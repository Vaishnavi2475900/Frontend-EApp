import { Injectable } from '@angular/core'
import { HttpClient } from '@angular/common/http'
import { Observable } from 'rxjs'
import { Content } from '../Models/content.Model'
 
@Injectable({
providedIn:'root'
})
 
export class ContentService{
 
apiUrl="http://localhost:5273/api/content"
 
constructor(private http:HttpClient){}
 
getContents():Observable<Content[]>{
return this.http.get<Content[]>(this.apiUrl)
}
 
addContent(content:Content){
return this.http.post(this.apiUrl,content)
}
 
updateContent(content:Content){
return this.http.put(this.apiUrl,content)
}
 
deleteContent(id:number){
return this.http.delete(`${this.apiUrl}/${id}`)
}
 
}
 