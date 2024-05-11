import { Component, OnInit } from '@angular/core';
import { AuthService } from './services/auth.service';
import { Router } from '@angular/router';
import { LoadingService } from './services/loading.service';

@Component({
  selector: 'app-root',
  template: `
    <app-loader></app-loader> <!-- Loader je uvek prisutan -->
    <ng-container *ngIf="!isLoginRoute()"> <!-- Prikazuje navbar osim na login -->
      <app-navbar></app-navbar>
    </ng-container>
    <router-outlet *ngIf="isReady"></router-outlet> <!-- Prikazuje sadržaj samo ako je spreman -->
  `
})
export class AppComponent implements OnInit {
  isReady = false; // Kontroliše kada je aplikacija spremna

  constructor(
    private authService: AuthService,
    private router: Router,
    private loadingService: LoadingService
  ) {}

  ngOnInit() {
    // Proveri stanje prijave pri inicijalizaciji
    const isLoggedIn = this.authService.isLoggedIn();
    if (!isLoggedIn) {
      this.authService.logout(); // Ako nije prijavljen, preusmeri na login
    }
    this.loadingService.showLoader(); // Prikaži loader odmah

    setTimeout(() => { //  vreme da se proveri stanje
      if (this.authService.isLoggedIn()) {
        this.isReady = true; // Aplikacija je spremna
        this.loadingService.hideLoader(); // Sakrij loader
      } else {
        this.router.navigate(['/login']); // Ako nije prijavljen, preusmeri na login
      }
    }, 300); 
  }

  isLoginRoute(): boolean {
    return this.router.url === '/login'; // Proverava da li je trenutna ruta login
  }
}