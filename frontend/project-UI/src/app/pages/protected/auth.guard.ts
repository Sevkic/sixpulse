import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService); // Injektuj AuthService
  const router = inject(Router); // Injektuj Router

  if (authService.isLoggedIn()) {
    return true; // Ako je korisnik prijavljen
  } else {
    return router.createUrlTree(['/login']); // Preusmeravanje na login
  }
};
