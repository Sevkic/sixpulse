import { Injectable } from "@angular/core";

import { LoadingService } from "./loading.service";
import { Router } from "@angular/router";

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private authTokenKey = 'authToken';

  constructor(
    private router: Router,
    private loadingService: LoadingService 
  ) {}

  getAuthToken(): string | null {
    try {
      if (typeof localStorage !== 'undefined') {
        return localStorage.getItem(this.authTokenKey);
      } else {
        return null;
      }
    } catch (error) {
      console.error('Error accessing localStorage:', error);
      return null;
    }
  }

  setAuthToken(token: string): void {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(this.authTokenKey, token);
    } else {
      console.error('localStorage is not available. set');
    }
  }

  clearAuthToken(): void {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(this.authTokenKey); // Očisti token
    }
  }

  isLoggedIn(): boolean {
    if (typeof localStorage !== 'undefined') {
      return !!this.getAuthToken();
    } else {
      console.error('localStorage is not available. logged');
      return false;
    }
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
      // Ovo bi trebalo da bude objekat sa informacijama o korisniku 
      // iz tokena
    } else {
      return null;
    }
  }

  logout() {
    this.loadingService.showLoader // Pokreni loader
    this.clearAuthToken(); // Očisti token
    this.router.navigate(['/login']).then(() => {
      this.loadingService.hideLoader(); // Zaustavi loader nakon preusmeravanja
    });
  }


}
