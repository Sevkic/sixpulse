import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service'; // Dodajte import AuthService

@Injectable({
  providedIn: 'root'
})
export class UserService {
  baseUrl = 'http://localhost:5002/api/User';

  constructor(
    private http: HttpClient,
    private authService: AuthService // Dodajte AuthService kao zavisnost
  ) {}

  getUserDetails(): Observable<any> {
    // Dobijanje tokena kroz AuthService
    const token = this.authService.getAuthToken();

    // Provera da li je token dostupan
    if (!token) {
      console.error('Token nije dostupan.');
      // Možete dodati dodatnu logiku ili rukovanje ovde
      return;
    }

    // Kreiranje zaglavlja sa autorizacijskim tokenom
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    // Slanje HTTP GET zahteva za dobijanje korisničkih detalja
    return this.http.get<any>(this.baseUrl, { headers });
  }
}
