import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  user: any = {}; // Objekat za čuvanje korisničkih informacija

  constructor(private authService: AuthService) {} // Injektujte AuthService

  ngOnInit() {
    // Prikaz korisničkih informacija prilikom inicijalizacije komponente
    this.getUserProfile();
  }

  getUserProfile() {
    // Dobijanje korisničkih informacija iz tokena korišćenjem AuthService
    const token = this.authService.getAuthToken();
    console.log("TO JE OVO??????" +token);
    if (token) {
      this.user = this.authService.decodeToken(token);
      console.log(this.user);
    }
  }

  saveChanges() {
    // Implementirajte logiku za čuvanje ažuriranih podataka korisnika
  }

  changePassword() {
    // Implementirajte logiku za promenu šifre
  }
}
