import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {

  constructor(private router: Router) {}

  logoutModal = false;

openLogoutModal() {
  this.logoutModal = true;
}

closeLogoutModal() {
  this.logoutModal = false;
}

confirmLogout() {
  this.logoutModal = false;

   // Clear session / token if needed
  localStorage.clear();

  // Redirect to login page
  window.location.href = '/login';
}

}