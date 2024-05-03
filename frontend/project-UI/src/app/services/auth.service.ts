import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable } from 'rxjs';
import { Router } from "@angular/router";
import { LoadingService } from "./loading.service";

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private authTokenKey = 'authToken';
  private isLoggedInSubject = new BehaviorSubject<boolean>(this.checkLoggedInInitially()); // Proveri početno stanje prijave
  public isLoggedIn$: Observable<boolean> = this.isLoggedInSubject.asObservable();

  constructor(
    private router: Router,
    private loadingService: LoadingService
  ) {}

  private checkLoggedInInitially(): boolean {
    return this.isLocalStorageAvailable() && !!this.getAuthToken(); // Proveri za token
  }

  getAuthToken(): string | null {
    if (typeof localStorage !== 'undefined') {
      const token = localStorage.getItem('authToken');
      console.log('Token:', token); // Logovanje
      return token; 
    } else {
      console.error('localStorage nije dostupan.');
      return null; 
    }
  }

  setAuthToken(token: string): void {
    if (this.isLocalStorageAvailable()) {
      localStorage.setItem(this.authTokenKey, token);
      this.isLoggedInSubject.next(true); // Ažuriraj stanje prijave
    } else {
      console.error('localStorage nije dostupan.');
    }
  }

  clearAuthToken(): void {
    if (this.isLocalStorageAvailable()) {
      localStorage.removeItem(this.authTokenKey); // Očisti token
      this.isLoggedInSubject.next(false); // Ažuriraj stanje prijave
    }
  }

  isLoggedIn(): boolean {
    return this.isLocalStorageAvailable() && !!localStorage.getItem(this.authTokenKey); // Proveri da li je prijavljen
  }

  decodeToken(token: string): any {
    try {
      const payloadBase64 = token.split('.')[1];
      const payloadJson = atob(payloadBase64);
      return JSON.parse(payloadJson); // Decode token
    } catch (error) {
      console.error('Greška prilikom dekodiranja tokena:', error);
      return null; // Sigurno ponašanje
    }
  }

  getCurrentUser(): any {
    const token = this.getAuthToken();
    if (token) {
      return this.decodeToken(token); // Vraća dekodirani token
    } else {
      return null; // Ako nema tokena
    }
  }

  logout(): void {
    this.loadingService.showLoader(); // Prikaz loadera
    this.clearAuthToken(); // Očisti token
    this.router.navigate(['/login']).then(() => {
      this.loadingService.hideLoader(); // Sakrij loader
    });
  }

  private isLocalStorageAvailable(): boolean {
    try {
      const test = 'localStorage_test';
      localStorage.setItem(test, test);
      localStorage.removeItem(test);
      return true; // localStorage je dostupan
    } catch (e) {
      console.error('localStorage nije dostupan.');
      return false; // localStorage nije dostupan
    }
  }
}
