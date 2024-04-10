import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Project, ProjectEdit, ProjectStatus } from '../models/project.model';
import { Member } from '../models/member.model';
import { ITask, ITaskStatus, Task, TaskDto } from '../models/task.model';
import { Observable } from 'rxjs';
import { GanttGroup, GanttItem } from '@worktile/gantt';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {
  private baseUrl = "http://localhost:5002/api";

  private _url = "http://localhost:5002/api/Project/User/filter";

  private url = "http://localhost:5002/api";//Task/user/3/tasks

  constructor(protected http: HttpClient) { }

  getProjectById(id: number) : Observable<Project>
  {
    /*
    return {
      projectId: 1,
      parentId: 0,
      name: "Project 1",
      startDate: new Date(),
      endDate: new Date(),
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce convallis ex sed blandit volutpat. Nullam tempus lectus a egestas faucibus. Donec tempor ac nulla ut aliquam.",
      status: 1
    };
    */
    
    return this.http.get<Project>(this.url + "/Project/" + id)
  }

  getProjectStatus(id: number) : Observable<ProjectStatus>
  {
    return this.http.get<ProjectStatus>(this.url + "/ProjectStatus/projectstatus/get/" + id + "/status")
  }

  getAllProjectStatus() : Observable<ProjectStatus[]>
  {
    return this.http.get<ProjectStatus[]>(this.url + "/ProjectStatus/projectstatus/get/allstatuses");
  }
  
  // https://localhost:7276/api/Task/projects/1/tasks
  getAllTasksForProject(projectId : number) : Observable<TaskDto[]>{
    return this.http.get<TaskDto[]>(this.baseUrl + "/Task/projects/" + projectId + "/tasks");
  }

  // https://localhost:7276/api/ProjectMember/1
  getAllMembersForProject(projectId : number) : Observable<Member[]>{
    return this.http.get<Member[]>(this.baseUrl + "/ProjectMember/" + projectId);
  }
  
  changeProjectStatus(projectId: number, statusId: number) : Observable<any>
  {
    return this.http.put(this.url + "/ProjectStatus/projectstatus/" + projectId, {statusId: statusId});
  }

  editProject(projectId: number, projectDetails: ProjectEdit) : Observable<any>
  {
    return this.http.put(this.url + "/Project/" + projectId, projectDetails);
  }

  getAllSubProjectsForProjectGantt(projectId : number) : Observable<GanttGroup[]>
  {
    return this.http.get<GanttGroup[]>(this.url + "/Gantt/Subproject/" + projectId);
  }

  getAllTasksProjectGantt(projectId : number) : Observable<GanttItem[]>
  {
    return this.http.get<GanttItem[]>(this.url + "/Gantt/Tasks/" + projectId);
  }

  /*
  addTaskStatus(projectId: number, statusName: string) : Observable<any>
  {
    return this.http.put(this.baseUrl + "/Task", {statusName: statusName});
  }

  addTaskStatusToProject(projectId: number, statusId: number) : Observable<any>
  {
    return this.http.put(this.baseUrl + "/Task", {projectId: projectId, statusId: statusId});
  }
  */
  getAllProjects() : Observable<Project[]>{
    return this.http.get<Project[]>(this._url + "?UserId=3");
  }

  /* Ako se uopste budu potprojekti dovlacili zasebno */
  getAllSubprojects(parentProjectId: number){
    return [
      {
        id: 1,
        name: "Subproject 1",
        startline: new Date(),
        deadline: new Date(),
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce convallis ex sed blandit volutpat. Nullam tempus lectus a egestas faucibus. Donec tempor ac nulla ut aliquam.",
        status: "ACTIVE",
        leaders: []
      },
      {
        id: 2,
        name: "Subproject 2",
        startline: new Date(),
        deadline: new Date(),
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce convallis ex sed blandit volutpat. Nullam tempus lectus a egestas faucibus. Donec tempor ac nulla ut aliquam.",
        status: "ACTIVE",
        leaders: []
      },
      {
        id: 3,
        name: "Subproject 3",
        startline: new Date(),
        deadline: new Date(),
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce convallis ex sed blandit volutpat. Nullam tempus lectus a egestas faucibus. Donec tempor ac nulla ut aliquam.",
        status: "ACTIVE",
        leaders: []
      },
      {
        id: 4,
        name: "Subproject 4",
        startline: new Date(),
        deadline: new Date(),
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce convallis ex sed blandit volutpat. Nullam tempus lectus a egestas faucibus. Donec tempor ac nulla ut aliquam.",
        status: "ACTIVE",
        leaders: []
      },
    ];
  }

  /* Proslediti id projekta */
  getAllProjectMembers(id: number) : Observable<Member[]>
  {
    /*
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
    */
    return this.http.get<Member[]>(this.url + "/ProjectMember/" + id)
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

  getProjectTaskStatus(projectId: number) : ITaskStatus[]{
    return [
      {
        id: 1,
        name: "In progress",
        color: "#58D25D"
      },
      {
        id: 2,
        name: "On hold",
        color: "#ECD400"
      },
      {
        id: 3,
        name: "Blocked",
        color: "#FF3434"
      },
      {
        id: 4,
        name: "Closed",
        color: "#1E1E1E"
      }
    ];
  }


}
