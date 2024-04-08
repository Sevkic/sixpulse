import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserLoginService {

  constructor(private http: HttpClient) {}

  submitLogin(username: string, password: string) {
    const requestData = { username, password };
    console.log(requestData);
    return this.http.post<any>('http://localhost:5002/Auth/login', requestData);
  
  }
}
