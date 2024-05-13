import { Component, OnInit } from '@angular/core';
import { AuthService } from './services/auth.service';
import { NavigationCancel, NavigationEnd, NavigationError, NavigationStart, Router } from '@angular/router';
import { LoadingService } from './services/loading.service';

@Component({
  selector: 'app-root',
  template: `
    <app-navbar *ngIf="!isLoginRoute()"></app-navbar>
    <router-outlet></router-outlet>
    <app-loader *ngIf="isLoading"></app-loader>
  `
})
export class AppComponent implements OnInit {
  isLoading = true;

  constructor(
    private authService: AuthService,
    private router: Router,
    private loadingService: LoadingService
  ) {}

ngOnInit() {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationStart) {
        this.loadingService.showLoader(); // Prikaži loader prilikom početka navigacije
      } else if (event instanceof NavigationEnd || event instanceof NavigationCancel || event instanceof NavigationError) {
        // Nakon što se stranica učita, sakrij loader
        setTimeout(() => {
          this.loadingService.hideLoader();
        }, 300); // Prilagodite vrijeme prema potrebi
      }
    });

    this.authService.getCurrentUser().subscribe((user: any) => { // Precizirali smo tip 'user' kao 'any'
      if (user || !this.authService.isLoggedIn()) {
        // Ako je korisnik prijavljen ili ako nije prijavljen, označi da je učitavanje završeno i sakrij loader
        this.isLoading = false;
        this.loadingService.hideLoader();
      } else {
        // Ako korisnik nije prijavljen i nije dostupan token, prikaži loader dok se token ne dohvati
        this.loadingService.showLoader();
      }
    });
  }

  isLoginRoute(): boolean {
    return this.router.url === '/login';
  }
}