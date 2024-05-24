import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { AuthService } from './auth.service';
import userInfoPage from '../pages/user-page/user-page.component';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  baseUrl = 'http://localhost:5002/api/User';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) { }

  getUserDetails(): Observable<any> {
    const token = this.authService.getAuthToken();
    if (!token) {
      return throwError(() => new Error("Token nije dostupan."));
    }

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    return this.http.get<any>(this.baseUrl, { headers }).pipe(
      tap((response) => {
        console.log("Podaci dobijeni od getUserDetails():", response);
      }),
      catchError((error) => {
        console.error("Greška pri dobijanju detalja korisnika:", error);
        return throwError(() => new Error(error));
      })
    );
  }

  getUserInfoById(id : number): Observable<userInfoPage> {
    const token = this.authService.getAuthToken();
    if (!token) {
      return throwError(() => new Error("Token nije dostupan."));
    }

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    return this.http.get<userInfoPage>(this.baseUrl + "/" + id, { headers })
  }

  saveUserDetails(userDetails: any): Observable<any> {
    const token = this.authService.getAuthToken();
    if (!token) {
      return throwError(() => new Error("Token nije dostupan."));
    }

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });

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
        return throwError(() => new Error(error));
      })
    );
  }

  uploadProfileImage(formData: FormData) {
    /*
    const token = this.authService.getAuthToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    const uploadUrl = `${this.baseUrl}/user/upload`;
    return this.http.post(uploadUrl, formData, { headers });
    */
  }

  getImage(url : string) : Observable<Blob> {
    return  this.http.get<Blob>(this.baseUrl + "/user/getImage?url="+ url,{ responseType : 'blob' as 'json'} );
  }

}
