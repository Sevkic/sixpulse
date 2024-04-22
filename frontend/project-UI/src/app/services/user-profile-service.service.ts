import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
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

  saveUserDetails(userDetails: any): Observable<any> {
    const token = this.authService.getAuthToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  
    const profileImageUrl = userDetails.attachment?.url || '';
    const profileImageName = profileImageUrl.split('\\').pop();
  
    const payload = {
      email: userDetails.email,
      firstName: userDetails.firstName,
      globalRole: userDetails.globalRole,
      lastName: userDetails.lastName,
      username: userDetails.username,
      attachment: userDetails.attachment, // Koristite attachment ID
  };

  this.http.put(this.baseUrl, payload, { headers }).pipe(
    catchError((error) => throwError(error))).subscribe(() => console.log("Promene sačuvane"));
    return this.http.put(this.baseUrl, payload, { headers }).pipe(
      catchError((error) => {
        return throwError(error);
      })
    );
  }


  uploadProfileImage(userId: string, formData: FormData): Observable<any> {
    const token = this.authService.getAuthToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    const uploadUrl = `${this.baseUrl}/user/${userId}/upload`;
    return this.http.post(uploadUrl, formData, { headers }).pipe(
      catchError((error) => {
        console.error('Greška prilikom upload-a slike:', error);
        return throwError(error);
      }),
      tap((response: any) => {
        console.log('Attachment:', response.attachment);
      })
    );
  }
}
