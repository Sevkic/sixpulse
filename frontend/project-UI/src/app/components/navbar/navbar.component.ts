import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { UserService } from '../../services/user-profile-service.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {

  currentUser: any;

  constructor(private authService: AuthService, private router: Router, private userService: UserService,) {}

  ngOnInit(): void {
    this.getUserProfile();
  }


  getUserProfile(): void {
    this.userService.getUserDetails().subscribe({
      next: (userData) => {
        this.currentUser = userData;
      },
      error: (error) => {
        console.error('An error occurred while fetching user profile:', error);
      }
    });
  }

  logout(): void {
    this.authService.clearAuthToken();
    this.router.navigate(['/login']);
  }

}
