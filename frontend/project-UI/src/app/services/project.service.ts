import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Project } from '../models/project.model';
import { Member } from '../models/member.model';
import { ITask } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {

  constructor(protected http: HttpClient) { }

  getProjectById(id: number) : Project{
    return {
      projectId: 1,
      parentId: 0,
      name: "Project 1",
      startDate: new Date(),
      endDate: new Date(),
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce convallis ex sed blandit volutpat. Nullam tempus lectus a egestas faucibus. Donec tempor ac nulla ut aliquam."
    };
  }

  getAllProjects(){

  }

  /* Ako se uopste budu potprojekti dovlacili zasebno */
  getAllSubprojects(parentProjectId: number){
    return [
      {
        projectId: 1,
        parentId: 1,
        name: "Subproject 1",
        startDate: new Date(),
        endDate: new Date(),
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce convallis ex sed blandit volutpat. Nullam tempus lectus a egestas faucibus. Donec tempor ac nulla ut aliquam."
      },
      {
        projectId: 2,
        parentId: 1,
        name: "Subproject 2",
        startDate: new Date(),
        endDate: new Date(),
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce convallis ex sed blandit volutpat. Nullam tempus lectus a egestas faucibus. Donec tempor ac nulla ut aliquam."
      },
      {
        projectId: 3,
        parentId: 1,
        name: "Subproject 3",
        startDate: new Date(),
        endDate: new Date(),
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce convallis ex sed blandit volutpat. Nullam tempus lectus a egestas faucibus. Donec tempor ac nulla ut aliquam."
      },
      {
        projectId: 4,
        parentId: 1,
        name: "Subproject 4",
        startDate: new Date(),
        endDate: new Date(),
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce convallis ex sed blandit volutpat. Nullam tempus lectus a egestas faucibus. Donec tempor ac nulla ut aliquam."
      },
    ];
  }

  /* Proslediti id projekta */
  getAllProjectMembers(id: number) : Member[]
  {
    return [
      {
        id: 1,
        firstName: "Mark",
        lastName: "Thompson",
        username: "mark.thompson",
        profilePicture: "picture1",
        projectRole: "Project Manager"
      },
      {
        id: 2,
        firstName: "Julia",
        lastName: "Stevens",
        username: "julia.stevens",
        profilePicture: "picture2",
        projectRole: "Project Manager"
      },
      {
        id: 3,
        firstName: "James",
        lastName: "Marten",
        username: "james.marten",
        profilePicture: "picture3",
        projectRole: "Developer"
      },
      {
        id: 4,
        firstName: "Samantha",
        lastName: "Daves",
        username: "samantha.daves",
        profilePicture: "picture4",
        projectRole: "Developer"
      }
    ];
  }

  /* Ovo je za odabir povezanih taskova pri kreiranju taska, mozda treba novi interfejs ili tako nesto? */
  getAllProjectTasks(projectId: number) : ITask[]{
    return [
      {
        id: 1,
        title: "Task 2",
        description: "Opis taska",
        todos: ["Todo1", "Todo2"],
        attachments: ["pdf"],
        assignees: [1, 3],
        responsible: 1,
        startDate: "23/3/2024",
        endDate: "24/3/2024",
        points: 3,
        priority: 2,
        subproject: 2,
        dependsOn: [],
        dependentTasks: [],
        linkedTasks: []
      },
      {
        id: 2,
        title: "Task 4",
        description: "Opis taska",
        todos: ["Todo1", "Todo2"],
        attachments: ["pdf"],
        assignees: [1, 3],
        responsible: 1,
        startDate: "23/3/2024",
        endDate: "24/3/2024",
        points: 3,
        priority: 2,
        subproject: 2,
        dependsOn: [],
        dependentTasks: [],
        linkedTasks: []
      },
      {
        id: 3,
        title: "Task 6",
        description: "Opis taska",
        todos: ["Todo1", "Todo2"],
        attachments: ["pdf"],
        assignees: [1, 3],
        responsible: 1,
        startDate: "23/3/2024",
        endDate: "24/3/2024",
        points: 3,
        priority: 2,
        subproject: 2,
        dependsOn: [],
        dependentTasks: [],
        linkedTasks: []
      }
    ];
  }
}
