import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLoggedIn()) {
    return true; // Ako je korisnik prijavljen, dozvoljeno
  } else {
    return router.createUrlTree(['/login']); // Preusmerava na login ako nije
  }
};