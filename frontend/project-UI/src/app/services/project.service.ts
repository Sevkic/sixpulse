import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Project } from '../models/project.model';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {

  constructor(protected http: HttpClient) { }

  getProjectById(id: number){
    return new Project();
  }

  getAllProjects(){

  }


}
