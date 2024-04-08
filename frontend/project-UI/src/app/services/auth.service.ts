import { Injectable } from "@angular/core";

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private authTokenKey = 'authToken';

  constructor() {}

  getAuthToken(): string | null {
    if (typeof localStorage !== 'undefined') {
      return localStorage.getItem(this.authTokenKey);
    } else {
      console.error('localStorage is not available. get');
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
      localStorage.removeItem(this.authTokenKey);
    } else {
      console.error('localStorage is not available. clear');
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
}
