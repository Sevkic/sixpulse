import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserLoginService {

  constructor(private http: HttpClient) {}

  submitLogin(username: string, password: string) {
    const requestData = { username, password };
    return this.http.post<any>('http://softeng.pmf.kg.ac.rs:10191/Auth/login', requestData);
  
  }
}
