import { Injectable } from '@angular/core';
import { User } from '../interfaces/user';
import { HttpClient, HttpParams } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  urlLogin = "https://localhost:7276/Auth/login";
  protected user? : User;

  constructor(protected http: HttpClient) { }

  getUser() : User | undefined{
    return this.user;
  }

  submitLogin(username: string, password: string) {
    this.http.post(this.urlLogin, {'username': username, 'password': password}).subscribe((result)=>{console.log(result)})
  }
}
