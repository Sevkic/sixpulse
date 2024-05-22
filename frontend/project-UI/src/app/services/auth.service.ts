import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, switchMap } from 'rxjs';
import { Router } from '@angular/router';
import { LoadingService } from './loading.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { GlobalRole, ProjectRole } from '../models/enums';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private authTokenKey = 'authToken';
  private isLoggedInSubject = new BehaviorSubject<boolean>(false);
  public isLoggedIn$: Observable<boolean> = this.isLoggedInSubject.asObservable();
  private currentUserSubject = new BehaviorSubject<any>(null);
  public currentUser$: Observable<any> = this.currentUserSubject.asObservable();
  private userRole: GlobalRole = GlobalRole.UNDEFINED;
  private userProjectRole: ProjectRole = ProjectRole.UNDEFINED;

  constructor(
    private router: Router,
    private loadingService: LoadingService,
    private http: HttpClient
  ) {
    const token = this.getAuthToken();
    if (token)
    {
      this.isLoggedInSubject.next(true);
      const currentUser = this.decodeToken(token);
      if (currentUser) {
        this.currentUserSubject.next(currentUser);
        
        if(this.userRole == GlobalRole.UNDEFINED)
        {
          this.setGlobalRole(); //ovo mislim da nije ni potrebno
        }
      }
    }
    else
    {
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

        this.setGlobalRole();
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
    this.userRole = GlobalRole.UNDEFINED;
    this.router.navigate(['/login']).then(() => {
      this.loadingService.hideLoader();})
    /*
    setTimeout(() => {
      this.router.navigate(['/login']).then(() => {
        this.loadingService.hideLoader(); // Sakrij loader nakon navigacije na stranicu za prijavu
      });
    }, 200); // Dodatno kašnjenje pre nego što se navigacija izvrši, prilagodite po potrebi
    */
  }

  getGlobalRole()  // if logged in and userrole undef ----> get
  {
    if(this.userRole == GlobalRole.UNDEFINED)
    {
      return this.setGlobalRole().pipe(
        switchMap(response => {
          console.log('AUTH SERVICE GLOBAL ROLE: ', this.userRole);
          return of(this.userRole); // Return any data you want as an observable
        })
      );
    }
    else
    {
      return of(this.userRole);
    }
  }

  private setGlobalRole(): Observable<any>
  {
    const token = this.getAuthToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    return this.http.get('http://localhost:5002/api/User/getCurrentUserGlobalRole', { headers }).pipe(
      switchMap(response => {
        console.log('GLOBAL ROLE: ', response)
        this.userRole = Number.parseInt(response.toString());
        console.log('USER ROLE: ', this.userRole);

        if(this.userRole == GlobalRole.ADMIN)
        {
          console.log("ADMIN");
        }
        else if(this.userRole == GlobalRole.PROJECT_MANAGER)
        {
          console.log("PROJECT_MANAGER");
        }
        else if(this.userRole == GlobalRole.BASIC_USER)
        {
          console.log("BASIC_USER");
        }

        return of(this.userRole);
      })
    );
  }

  getProjectRole(projectId: Number): Observable<any>
  {
    const token = this.getAuthToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    return this.http.get('http://localhost:5002/api/Project/getCurrentUserProjectRole/' + projectId, { headers }).pipe(
      switchMap(response => {
        // Process the response here
        console.log('PROJECT ROLE: ', response)
        let role = Number.parseInt(response.toString());
        console.log('USER ROLE: ', role, ' ON PROJECT: ', projectId);

        if(role == ProjectRole.OWNER)
        {
          console.log("OWNER");
        }
        if(role == ProjectRole.PROJECT_MANAGER)
        {
          console.log("PROJECT_MANAGER");
        }
        if(role == ProjectRole.BASIC_USER)
        {
          console.log("BASIC_USER");
        }
        return of(role); // Return any data you want as an observable
      })
    );
  }
}
