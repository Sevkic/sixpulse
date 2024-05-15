import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  baseUrl = 'https://localhost:44365/api/User';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) { }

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
      'Content-Type': 'application/json' // Postavite tip sadržaja na JSON
    });

    // Kreiranje objekta koji će sadržati samo ime datoteke slike
    const payload = {
      email: userDetails.email,
      firstName: userDetails.firstName,
      globalRole: userDetails.globalRole,
      lastName: userDetails.lastName,
      profileImage: userDetails.profileImage.split('\\').pop(), // Dobijanje samo imena datoteke iz putanje
      username: userDetails.username
    };

    return this.http.put(this.baseUrl, payload, { headers }).pipe(
      catchError(error => {
        return throwError(error);
      })
    );
  }

  uploadProfileImage(formData: FormData) {
    const token = this.authService.getAuthToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
    });
    const uploadUrl = `${this.baseUrl}/user/upload`;
    return this.http.post(uploadUrl, formData, { headers });
  }

  getImage(url : string) : Observable<Blob> {
    return  this.http.get<Blob>(this.baseUrl + "/user/getImage?url="+ url,{ responseType : 'blob' as 'json'} );
  }

}
