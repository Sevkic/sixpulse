import { Injectable } from '@angular/core';
import { GlobalRole, User } from '../models/user.model';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, last } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  baseUrl = "http://softeng.pmf.kg.ac.rs:10191/api";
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

  // http://softeng.pmf.kg.ac.rs:10191/api/User/getAllUsers
  getAllUsers() : Observable<any>
  {
    return this.http.get<any>(this.baseUrl + "/User/getAllUsers");
  }

  // http://softeng.pmf.kg.ac.rs:10191/api/User/ProjectManagers
  getAllManagers() : Observable<any>
  {
    return this.http.get<any>(this.baseUrl + "/User/ProjectManagers");
  }

  // http://softeng.pmf.kg.ac.rs:10191/api/UserRole/globalRoles
  GetAllGlobalRoles() : Observable<GlobalRole[]>
  {
    return this.http.get<GlobalRole[]>(this.baseUrl + "/UserRole/globalRoles");
  }

  // http://softeng.pmf.kg.ac.rs:10191/Auth/register
  registerNewUser(firstName : string,lastName : string, username : string, password : string, email :string,roleId : number) : Observable<any>
  {
    console.log(firstName)
    console.log(lastName)
    console.log(username)
    console.log(password)
    console.log(email)
    console.log(roleId)

    const body = {
      firstName: firstName,
      lastName : lastName,
      username : username,
      password: password,
      email: email,
      roleId : roleId
    }

    return this.http.post<any>("http://softeng.pmf.kg.ac.rs:10191/Auth/register",body);
  }

}
