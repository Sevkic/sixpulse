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
      return throwError("Token nije dostupan.");
    }
  
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  
    return this.http.get<any>(this.baseUrl, { headers }).pipe(
      tap((response) => {
        console.log("Podaci dobijeni od getUserDetails():", response); // Ispisuje podatke
      }),
      catchError((error) => {
        console.error("Greška pri dobijanju detalja korisnika:", error);
        return throwError(error);
      })
    );
  }

  saveUserDetails(userDetails: any): Observable<any> {
    const token = this.authService.getAuthToken();
    if (!token) {
      return throwError("Token nije dostupan.");
    }

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });

    // Zamena backslash-a sa forward slash-om
    const sanitizedAttachment = userDetails.attachment
      ? { ...userDetails.attachment, url: userDetails.attachment.url.replace(/\\/g, '/') }
      : null;

    const payload = {
      ...userDetails,
      attachment: sanitizedAttachment
    };

    console.log('Payload za slanje:', payload);

    return this.http.put(this.baseUrl, payload, { headers }).pipe(
      catchError((error) => {
        console.error("Greška pri čuvanju promena:", error);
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
        console.error("Greška pri uploadu profilne slike:", error);
        return throwError(error);
      })
    );
  }
}
