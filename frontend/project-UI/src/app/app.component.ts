import { Component, OnInit } from '@angular/core';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  template: `
    <app-navbar></app-navbar> 
    <router-outlet></router-outlet>
  `
})
export class AppComponent implements OnInit {
  constructor(private authService: AuthService) {}

  ngOnInit() {
    // Proveri stanje prijave pri inicijalizaciji
    const isLoggedIn = this.authService.isLoggedIn();
    if (!isLoggedIn) {
      this.authService.logout(); // Ako nije prijavljen, preusmeri na login
    }
  }
}
