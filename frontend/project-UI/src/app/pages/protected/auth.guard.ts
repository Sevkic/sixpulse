import { CanActivateFn, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { catchError, map, of, switchMap } from 'rxjs';
import { GlobalRole } from '../../models/enums';

export const authGuard: CanActivateFn = (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot
) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  /*
  if (authService.isLoggedIn()) {
    const globalPermissions: [] = route.data['globalPermissions'];
    const projectPermissions: [] = route.data['projectPermissions'];
    
    if (globalPermissions)
    {
      console.log('REQUIRED GLOBAL PERMISSIONS: ', globalPermissions);

      authService.getGlobalRole().subscribe({
        next: (role) => 
        {
          var value = globalPermissions.find(p => p == role);

          if(value)
            return true;
          else
            return router.createUrlTree(['/profile']); // Preusmerava na 404 ako ne sme da pristupi
        },
        error: (response) =>
        {
          return router.createUrlTree(['/profile']); // Preusmerava na 404 ako ne sme da pristupi
        }
      })

    }
    else if(projectPermissions)
    {
      const projectId = route.params['projectId'] ? route.params['projectId'] : route.params['id'];
      console.log('REQUIRED PROJECT PERMISSIONS: ', projectPermissions);
      
      authService.getProjectRole(projectId).subscribe({
        next: (role) => 
        {
          var value = projectPermissions.find(p => p == role);

          if(value)
            return true;
          else
            return router.createUrlTree(['/profile']); // Preusmerava na 404 ako ne sme da pristupi
        },
        error: (response) =>
        {
          return router.createUrlTree(['/profile']); // Preusmerava na 404 ako ne sme da pristupi
        }
      })

    }
    else
    {
      return true; // Ako je korisnik prijavljen
    }
  } else {
    return router.createUrlTree(['/login']); // Preusmerava na login ako nije prijavljen
  }
  */
  return of(authService.isLoggedIn()).pipe(
    switchMap((isLoggedIn: boolean) => {
      if (isLoggedIn) {
        const globalPermissions: [] = route.data['globalPermissions'];
        const projectPermissions: [] = route.data['projectPermissions'];

        if (globalPermissions) {
          console.log('REQUIRED GLOBAL PERMISSIONS: ', globalPermissions);
          return authService.getGlobalRole().pipe(
            map((role) => {
              var value = globalPermissions.find(p => p == role);

          if(value)
            return true;
          else
            return router.createUrlTree(['/profile']); // Preusmerava na 404 ako ne sme da pristupi
            }),
            catchError(() => {
              return of(router.createUrlTree(['/profile'])); // Redirect to profile page on error
            })
          );
        } else if (projectPermissions) {
          const projectId = route.params['projectId'] ? route.params['projectId'] : route.params['id'];
          console.log('REQUIRED PROJECT PERMISSIONS: ', projectPermissions);
          return authService.getProjectRole(projectId).pipe(
            map((role) => {
              var value = projectPermissions.find(p => p == role);

          if(value)
            return true;
          else
            return router.createUrlTree(['/profile']); // Preusmerava na 404 ako ne sme da pristupi
            }),
            catchError(() => {
              return of(router.createUrlTree(['/profile'])); // Redirect to profile page on error
            })
          );
        } 
        else if(route.data['alreadyLoggedIn'])
        {
          return of(router.createUrlTree(['/profile'])); // Preusmerava na 404 ako ne sme da pristupi
        }
        else {
          return of(true); // User is authenticated and no permissions required
        }
      } else {
        return of(router.createUrlTree(['/login'])); // Redirect to login page if not logged in
      }
    })
  );
};
