import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private authService: AuthService, private router: Router) {}

  canActivate(): boolean {
    if (this.authService.isLoggedIn()) {
      return true; // Korisnik je prijavljen, dozvoli pristup ruti
    } else {
      // Korisnik nije prijavljen, preusmeri na stranicu za prijavu
      this.router.navigate(['/login']);
      return false;
    }
  }
}
