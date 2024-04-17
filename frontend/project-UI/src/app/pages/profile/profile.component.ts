import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/user-profile-service.service';
@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  user: any = {}; // Objekat za čuvanje korisničkih informacija

  constructor(private userService: UserService) {} // Injektujte UserService
  
  ngOnInit() {
    this.getUserProfile();
  }

  getUserProfile() {
    this.userService.getUserDetails().subscribe({
      next: (userData) => {
        this.user = userData;
        console.log(this.user);
      }
    });
  }
  
  saveChanges(): void {
    this.userService.saveCurrentUserDetails().subscribe({
      next: (response) => {
        console.log('Izmene su uspešno sačuvane.');
      },
      error: (error) => {
        console.error('Došlo je do greške prilikom čuvanja izmena:', error);
      }
    });
  }
  
  

  changePassword() {
    // Implementirajte logiku za promenu šifre
  }
}
