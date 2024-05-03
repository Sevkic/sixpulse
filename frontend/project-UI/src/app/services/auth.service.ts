import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Router } from '@angular/router';
import { LoadingService } from './loading.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private authTokenKey = 'authToken';
  private isLoggedInSubject = new BehaviorSubject<boolean>(false);
  public isLoggedIn$: Observable<boolean> = this.isLoggedInSubject.asObservable();

  constructor(
    private router: Router,
    private loadingService: LoadingService
  ) {
    const token = this.getAuthToken();
    this.isLoggedInSubject.next(!!token); // Ažurira početno stanje prijave
  }

  private isClientSide(): boolean {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  }

  getAuthToken(): string | null {
    if (this.isClientSide()) {
      return localStorage.getItem(this.authTokenKey);
    } else {
      return null; // Ako nije klijent-side
    }
  }

  setAuthToken(token: string): void {
    if (this.isClientSide()) {
      localStorage.setItem(this.authTokenKey, token);
      this.isLoggedInSubject.next(true); // Ažurira stanje prijave
    }
  }

  clearAuthToken(): void {
    if (this.isClientSide()) {
      localStorage.removeItem(this.authTokenKey); // Očisti token
      this.isLoggedInSubject.next(false); // Ažurira stanje prijave
    }
  }

  isLoggedIn(): boolean {
    return this.isClientSide() && !!this.getAuthToken(); // Proveri da li je prijavljen
  }

  decodeToken(token: string): any {
    try {
      const payloadBase64 = token.split('.')[1];
      const payloadJson = atob(payloadBase64);
      return JSON.parse(payloadJson); // Dekodiraj JSON iz tokena
    } catch (error) {
      console.error('Greška prilikom dekodiranja tokena:', error);
      return null; // Sigurno ponašanje
    }
  }

  getCurrentUser(): any {
    const token = this.getAuthToken();
    if (token) {
      return this.decodeToken(token); // Vraća dekodirani objekat iz tokena
    } else {
      return null; // Ako nema tokena
    }
  }

  logout(): void {
    this.loadingService.showLoader(); // Prikaz loadera
    this.clearAuthToken(); // Očisti token
    this.router.navigate(['/login']).then(() => {
      this.loadingService.hideLoader(); // Sakrij loader nakon preusmeravanja
    });
  }

  // Ako lokalStorage nije dostupan, nemoj pokušavati da ga koristiš
  private isLocalStorageAvailable(): boolean {
    try {
      const test = 'localStorage_test';
      localStorage.setItem(test, test); // Testiraj localStorage
      localStorage.removeItem(test);
      return true; // Ako uspe
    } catch (e) {
      console.error('localStorage nije dostupan.'); // Ako nije
      return false;
    }
  }
}
