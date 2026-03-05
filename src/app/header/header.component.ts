import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {

pageTitle: any;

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