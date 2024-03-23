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

  getProjectById(id: number){
    return new Project();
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
        deadline: new Date()
      },
      {
        projectId: 2,
        parentId: 1,
        name: "Subproject 2",
        deadline: new Date()
      },
      {
        projectId: 3,
        parentId: 1,
        name: "Subproject 3",
        deadline: new Date()
      },
      {
        projectId: 4,
        parentId: 1,
        name: "Subproject 4",
        deadline: new Date()
      },
    ];
  }

  /* Proslediti id projekta */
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
