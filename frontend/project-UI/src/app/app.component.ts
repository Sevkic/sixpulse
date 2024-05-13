import { Component, OnInit } from '@angular/core';
import { AuthService } from './services/auth.service';
import { NavigationCancel, NavigationEnd, NavigationError, NavigationStart, Router } from '@angular/router';
import { LoadingService } from './services/loading.service';

@Component({
  selector: 'app-root',
  template: `
    <app-navbar *ngIf="isLoggedIn"></app-navbar>
    <router-outlet></router-outlet>
    <app-loader *ngIf="isLoading"></app-loader>
  `
})
export class AppComponent implements OnInit {
  isLoggedIn = false;
  isLoading = true;

  constructor(
    private authService: AuthService,
    private router: Router,
    private loadingService: LoadingService
  ) {}

  ngOnInit() {
    // Pokažemo loader prilikom inicijalizacije
    this.loadingService.showLoader();

    // Proveravamo status prijave
    this.isLoggedIn = this.authService.isLoggedIn();

    // Ako je korisnik prijavljen, sakrijemo loader
    if (this.isLoggedIn) {
      this.loadingService.hideLoader();
      this.isLoading = false;
    }

    // Pretplaćujemo se na promene u stanju prijave korisnika
    this.authService.isLoggedIn$.subscribe(isLoggedIn => {
      this.isLoggedIn = isLoggedIn;
      // Ako korisnik nije prijavljen, sakrijemo loader
      if (!isLoggedIn) {
        this.loadingService.hideLoader();
        this.isLoading = false;
      }
    });

    // Pratimo događaje prilikom navigacije
    this.router.events.subscribe(event => {
      if (event instanceof NavigationStart) {
        // Ako je korisnik prijavljen, ne prikazujemo loader
        if (!this.isLoggedIn) {
          this.isLoading = true; // Prikaži loader prilikom početka navigacije ako korisnik nije prijavljen
        }
      } else if (event instanceof NavigationEnd || event instanceof NavigationCancel || event instanceof NavigationError) {
        // Nakon što se stranica učita, sakrij loader
        this.isLoading = false;
        this.loadingService.hideLoader();
      }
    });
  }
}
