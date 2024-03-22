import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Project } from '../models/project.model';
import { Member } from '../models/member.model';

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

  getAllProjectMembers() : Member[]
  {
    return [
      {
        id: 1,
        firstName: "Mark",
        lastName: "Thompson",
        username: "mark.thompson",
        profilePicture: "picture1"
      },
      {
        id: 2,
        firstName: "Julia",
        lastName: "Stevens",
        username: "julia.stevens",
        profilePicture: "picture2"
      },
      {
        id: 3,
        firstName: "James",
        lastName: "Marten",
        username: "james.marten",
        profilePicture: "picture3"
      },
      {
        id: 4,
        firstName: "Samantha",
        lastName: "Daves",
        username: "samantha.daves",
        profilePicture: "picture4"
      }
    ];
  }
}
