import { Component } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  standalone: false,
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {
  activeId:boolean =true;

togglehide()
{
  if(this.activeId)
  {
    this.activeId=false;
  }
  else
    this.activeId=true;
}
}
