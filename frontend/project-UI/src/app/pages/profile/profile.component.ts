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
    // Prikaz korisničkih informacija prilikom inicijalizacije komponente
    this.getUserProfile();
  }

  getUserProfile() {
    // Poziv UserService-a za dobijanje korisničkih informacija
    this.userService.getUserDetails().subscribe({
      next: (userData) => {
        // Postavljanje korisničkih informacija na user promenljivu
        this.user = userData;
        console.log(this.user);
      },
      error: (error) => {
        // Handlujte grešku prilikom dobijanja korisničkih informacija
        console.error('Greška prilikom dobijanja korisničkih informacija:', error);
        // Handlujte grešku
      }
    });
  }
  
  saveChanges() {
    // Implementirajte logiku za čuvanje ažuriranih podataka korisnika
  }

  changePassword() {
    // Implementirajte logiku za promenu šifre
  }
}
