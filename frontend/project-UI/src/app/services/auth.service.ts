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
  private currentUserSubject = new BehaviorSubject<any>(null);
  public currentUser$: Observable<any> = this.currentUserSubject.asObservable();

  constructor(
    private router: Router,
    private loadingService: LoadingService
  ) {
    const token = this.getAuthToken();
    if (token) {
      this.isLoggedInSubject.next(true);
      const currentUser = this.decodeToken(token);
      if (currentUser) {
        this.currentUserSubject.next(currentUser);
      }
    } else {
      this.isLoggedInSubject.next(false);
    }
  }

  private isClientSide(): boolean {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  }

  getAuthToken(): string | null {
    if (this.isClientSide()) {
      return localStorage.getItem(this.authTokenKey);
    } else {
      return null;
    }
  }

  setAuthToken(token: string): void {
    if (this.isClientSide()) {
      localStorage.setItem(this.authTokenKey, token);
      this.isLoggedInSubject.next(true);
      const currentUser = this.decodeToken(token);
      if (currentUser) {
        this.currentUserSubject.next(currentUser);
      }
    }
  }

  clearAuthToken(): void {
    if (this.isClientSide()) {
      localStorage.removeItem(this.authTokenKey);
      this.isLoggedInSubject.next(false);
    }
  }

  clearCurrentUser(): void {
    this.currentUserSubject.next(null);
  }

  isLoggedIn(): boolean {
    return this.isLoggedInSubject.value;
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
    return this.currentUserSubject.value;
  }

  logout(): void {
    this.loadingService.showLoader(); // Prikaži loader prilikom odjave
    this.clearAuthToken();
    this.clearCurrentUser();
    setTimeout(() => {
      this.router.navigate(['/login']).then(() => {
        this.loadingService.hideLoader(); // Sakrij loader nakon navigacije na stranicu za prijavu
      });
    }, 200); // Dodatno kašnjenje pre nego što se navigacija izvrši, prilagodite po potrebi
  }
}
