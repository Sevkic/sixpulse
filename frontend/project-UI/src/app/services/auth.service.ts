import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable } from 'rxjs';
import { Router } from "@angular/router";
import { LoadingService } from "./loading.service";

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private authTokenKey = 'authToken';
  private isLoggedInSubject = new BehaviorSubject<boolean>(this.checkLoggedInInitially()); // Check initial login state

  isLoggedIn$: Observable<boolean> = this.isLoggedInSubject.asObservable();

  constructor(
    private router: Router,
    private loadingService: LoadingService 
  ) {}

  private checkLoggedInInitially(): boolean {
    return !!this.getAuthToken(); // Check for token in localStorage
  }

  getAuthToken(): string | null {
    try {
      return localStorage.getItem(this.authTokenKey);
    } catch (error) {
      console.error('Error accessing localStorage:', error);
      return null;
    }
  }

  setAuthToken(token: string): void {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(this.authTokenKey, token);
      this.isLoggedInSubject.next(true); // Update login state
    } else {
      console.error('localStorage is not available. set');
    }
  }

  clearAuthToken(): void {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(this.authTokenKey);
    }
  }

  isLoggedIn(): boolean {
    return !!this.getAuthToken();
  }

  decodeToken(token: string): any {
    try {
      const payloadBase64 = token.split('.')[1];
      const payloadJson = atob(payloadBase64);
      return JSON.parse(payloadJson);
    } catch (error) {
      console.error('Greška prilikom dekodiranja tokena:', error);
      return null;
    }
  }

  getCurrentUser(): any {
    const token = this.getAuthToken();
    if (token) {
      const decodedToken = this.decodeToken(token);
      return decodedToken;
    } else {
      return null;
    }
  }

  logout() {
    this.loadingService.showLoader();
    this.clearAuthToken();
    this.isLoggedInSubject.next(false); // Update login state
    this.router.navigate(['/login']).then(() => {
      this.loadingService.hideLoader();
    });
  }
}
