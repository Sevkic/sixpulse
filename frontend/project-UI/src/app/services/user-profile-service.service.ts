import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  baseUrl = 'http://localhost:5002/api/User';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  getUserDetails(): Observable<any> {
    const token = this.authService.getAuthToken();
    if (!token) {
      return new Observable((observer) => {
        observer.error('Token nije dostupan. user-profile-service.service.ts');
      });
    }
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

  
    return this.http.get<any>(this.baseUrl, { headers }).pipe(
      catchError(error => {
        return new Observable((observer) => {
          observer.error(error);
        });
      })
    );
  }

  saveCurrentUserDetails(): Observable<any> {
    const currentUser = this.authService.getCurrentUser();
    if (currentUser) {
      const headers = new HttpHeaders({
        'Authorization': `Bearer ${currentUser.token}`
      });
  
      const url = `${this.baseUrl}/${currentUser.id}`;
  
      return this.http.put<any>(url, currentUser, { headers });
    } else {
      // Handle error if no user is logged in
      return throwError('No user is logged in.');
    }
  }
  
}
