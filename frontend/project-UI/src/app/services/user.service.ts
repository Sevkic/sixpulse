import { Injectable } from '@angular/core';
import { User } from '../models/user.model';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  baseUrl = "http://localhost:5002/api";
  urlLogin = "https://localhost:7276/Auth/login";
  urlRegister = "https://localhost:7276/Auth/register";
  protected user? : User;

  constructor(protected http: HttpClient) { }

  getUser() : User | undefined{
    return this.user;
  }

  submitLogin(username: string, password: string) {
    this.http.post(this.urlLogin, {'username': username, 'password': password}).subscribe((result)=>{console.log(result)})
  }

  submitRegister(firstName: string, lastName: string, username: string, password: string, email: string, role: string) {
    this.http.post(this.urlRegister, {"firstName": firstName, "lastName": lastName, "username": username, "password": password, "email": email, "roleId": 1}).subscribe((result)=>{console.log(result)})
  }

  // http://localhost:5002/api/User/getAllUsers
  getAllUsers() : Observable<any>
  {
    return this.http.get<any>(this.baseUrl + "/User/getAllUsers");
  }

}
