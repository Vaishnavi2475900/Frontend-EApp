import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  showProfile = false;

  toggleProfile() {
    this.showProfile = !this.showProfile;
  }
}
