import { Component,OnInit } from '@angular/core'
import { ContentService } from '../../services/content.services'
import { Content } from '../../Models/content.Model'
 
@Component({
 
selector:'app-content-management',
standalone:false,

templateUrl:'./content-management.component.html',
styleUrls:['./content-management.component.css']
 
})
 
export class ContentManagementComponent implements OnInit{
 
contents:Content[]=[]
 
content:Content={
 
contentID:0,
moduleID:0,
contentType:'',
title:'',
contentURI:'',
duration:0,
status:'Active'
 
}
 
constructor(private contentService:ContentService){}
 
ngOnInit():void{
this.loadContents()
}
 
loadContents(){
 
this.contentService.getContents().subscribe(data=>{
this.contents=data
})
 
}
 
addContent(){
 
this.contentService.addContent(this.content).subscribe(()=>{
this.loadContents()
})
 
}
 
updateContent(){
 
this.contentService.updateContent(this.content).subscribe(()=>{
this.loadContents()
})
 
}
 
deleteContent(id:number){
 
this.contentService.deleteContent(id).subscribe(()=>{
this.loadContents()
})
 
}
 
}
 