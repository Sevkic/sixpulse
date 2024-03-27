import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Project } from '../models/project.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {

  private _url = "https://localhost:7276/api/Project/User/3";

  constructor(protected http: HttpClient) { }

  getProjectById(id: number){
    return new Project();
  }

  getAllProjects() : Observable<Project[]>{
    return this.http.get<Project[]>(this._url);
  }


}
