import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class UserLoginService {

  constructor(private http: HttpClient) {}

  submitLogin(username: string, password: string) {
    const requestData = { username, password };
    return this.http.post<any>('https://localhost:44365/Auth/login', requestData);
  }
}
