import { CanActivateFn, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { catchError, map, of, switchMap } from 'rxjs';
import { GlobalRole } from '../../models/enums';
import { LoadingService } from '../../services/loading.service';

export const authGuard: CanActivateFn = (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot
) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  //const loader = inject(LoadingService); //

  //loader.showLoader(); //

  if (authService.isLoggedIn()) {
    return true; // Ako je korisnik prijavljen
  } else {
    return router.createUrlTree(['/login']); // Preusmerava na login ako nije prijavljen
  }
  /*
  return of(authService.isLoggedIn()).pipe(
    switchMap((isLoggedIn: boolean) => {
      if (isLoggedIn) 
      {
        console.log('AUTH SERVICE: User is logged in! Checking permissions...');
        const globalPermissions: [] = route.data['globalPermissions'];
        const projectPermissions: [] = route.data['projectPermissions'];

        if (globalPermissions) // Stranice za koje je potrebna globalna permisija
        {
          console.log('REQUIRED GLOBAL PERMISSIONS: ', globalPermissions);

          return authService.getGlobalRole().pipe(
            map((role) => {
              if(globalPermissions.find(p => p == role)) // Globalna uloga korisnika se nalazi medju zahtevanim
              {
                return true;
              }
              else // Globalna uloga korisnika se NE nalazi medju zahtevanim, odbijen pristup
              {
                return router.createUrlTree(['/error']); // Preusmerava na 404 ako ne sme da pristupi
              }
            }),
            catchError(() => {
              return of(router.createUrlTree(['/profile'])); // Redirect to profile page on error
            })
          );
        } 
        else if (projectPermissions) // Stranice za koje je potrebna permisija na nivou projekta
        {
          const projectId = route.params['projectId'] ? route.params['projectId'] : route.params['id']; //id projekta se javlja i kod stranica projekta i kod stranica taska
          
          // provera da li je potprojekat
          
          console.log('REQUIRED PROJECT PERMISSIONS: ', projectPermissions);

          return authService.getProjectRole(projectId).pipe(
            map((role) => {
              if(projectPermissions.find(p => p == role)) // Uloga korisnika na projektu se nalazi medju zahtevanim
              {
                return true;
              }
              else // Uloga korisnika na projektu se NE nalazi medju zahtevanim, odbijen pristup
              {
                return router.createUrlTree(['/error']); // Preusmerava na 404 ako ne sme da pristupi
              }
            }),
            catchError(() => {
              return of(router.createUrlTree(['/profile'])); // Redirect to profile page on error
            })
          );
        } 
        else if(route.data['alreadyLoggedIn'])
        {
          return authService.getGlobalRole().pipe(
            map((role) => {
              if(role == GlobalRole.ADMIN)
              {
                return router.createUrlTree(['/people']); // Vraca admina na people stranu ukoliko pokusa da pristupi landing ili login strani
              }
              else if(role == GlobalRole.BASIC_USER || role == GlobalRole.PROJECT_MANAGER)
              {
                return router.createUrlTree(['/home']); // Vraca project managera ili basic usera na home stranu ukoliko pokusa da pristupi landing ili login strani
              }
              else
              {
                return router.createUrlTree(['/profile']); // Verovatno se nikada nece desiti
              }
            }),
            catchError(() => {
              return of(router.createUrlTree(['/profile'])); // Redirect to profile page on error
            })
          );
        }
        else 
        {
          return of(true); // User is authenticated and no permissions required
        }
      } 
      else 
      {
        console.log('AUTH SERVICE: User is NOT logged in!');

        if(route.data['alreadyLoggedIn']) // User koji nije ulogovan moze slobodno da pristupi login i landing strani
        {
          return of(true)
        }

        return of(router.createUrlTree(['/login'])); // Redirect to login page if not logged in
      }
    })
  );
  */
};
