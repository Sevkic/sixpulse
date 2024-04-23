import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IAddProject, ISubproject, NewProjectReturn, Project, ProjectEdit, ProjectStatus } from '../models/project.model';
import { Member } from '../models/member.model';
import { Attachment, IProjectTaskStatus, ITask, ITaskStatus, Task, TaskDto } from '../models/task.model';
import { Observable, Subject, map } from 'rxjs';
import { GanttGroup, GanttItem } from '@worktile/gantt';
import { Subproject } from '../models/subproject.model';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {
  private baseUrl = "http://localhost:5002/api";

  private url = "http://localhost:5002/api";//Task/user/3/tasks

  newProjectSubject = new Subject<number>();

  constructor(protected http: HttpClient) { }

  getProjectById(id: number) : Observable<Project>
  {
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

  addSubProject(projectDetails: Subproject) 
  {
    return this.http.post(this.url + "/Project/project/create",projectDetails);
  }

  addTaskStatusToProject(projectId: number, status: IProjectTaskStatus) : Observable<any>
  {
    return this.http.post(this.url + "/TaskStatus/add", {projectId: projectId, taskStatusName: status.taskStatusName, taskColor: status.taskColor});
  }

  removeProjectTaskStatus(projectId: number, statusId: number) : Observable<any>
  {
    return this.http.delete(this.url + "/ProjectTask/project/" + projectId + "/status/" + statusId + "/delete");
  }

  // http://localhost:5002/api/Project/User/filter?UserId=1
  getAllProjects(title: string = '', startDate: string = '', endDate: string = '', projectStatusId: number = 0,managerId : number = 0): Observable<Project[]> {
    let url = `${this.baseUrl}/Project/User/filter?UserId=3`;

    if (title) {
      url += `&Title=${title}`;
    }
    if (startDate) {
      url += `&StartDate=${startDate}`;
    }
    if (endDate) {
      url += `&EndDate=${endDate}`;
    }
    if (projectStatusId) {
      url += `&ProjectStatusId=${projectStatusId}`;
    }
    if (managerId) {
      url += `&OwnerId=${managerId}`;
    }

    console.log(url)
    return this.http.get<Project[]>(url);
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
        leaders: [],
        parentId: 1
      },
      {
        id: 2,
        name: "Subproject 2",
        startline: new Date(),
        deadline: new Date(),
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce convallis ex sed blandit volutpat. Nullam tempus lectus a egestas faucibus. Donec tempor ac nulla ut aliquam.",
        status: "ACTIVE",
        leaders: [],
        parentId: 1
      },
      {
        id: 3,
        name: "Subproject 3",
        startline: new Date(),
        deadline: new Date(),
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce convallis ex sed blandit volutpat. Nullam tempus lectus a egestas faucibus. Donec tempor ac nulla ut aliquam.",
        status: "ACTIVE",
        leaders: [],
        parentId: 1

      },
      {
        id: 4,
        name: "Subproject 4",
        startline: new Date(),
        deadline: new Date(),
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce convallis ex sed blandit volutpat. Nullam tempus lectus a egestas faucibus. Donec tempor ac nulla ut aliquam.",
        status: "ACTIVE",
        leaders: [],
        parentId: 1
      },
    ];
  }

  // http://localhost:5002/api/Project/Subproject/1
  getAllSubprojectsForProject(parentProjectId: number) : Observable<ISubproject[]>
  {
    return this.http.get<ISubproject[]>(this.url + "/Project/Subproject/" + parentProjectId);
  }

  /* Proslediti id projekta */
  getAllProjectMembers(id: number) : Observable<Member[]>
  {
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



  getProjectTaskStatus(projectId: number) : Observable<ITaskStatus[]>
  {
    return this.http.get<ITaskStatus[]>(this.url + "/ProjectStatus/projectstatus/" + projectId + "/taskstatuses");
  }

  // http://localhost:5002/api/ProjectStatus/projectstatus/get/allstatuses
  getAllProjectStatuses() : Observable<any[]>
  {
    return this.http.get<any[]>(this.url + "/ProjectStatus/projectstatus/get/allstatuses");
  }

  // http://localhost:5002/api/Project/File/1
  uploadProjectFile(projectId: number, file: File) : Observable<any> {
    const formData = new FormData();
    formData.append('file', file);

    return this.http.post(this.baseUrl + "/Project/File/" + projectId, formData);
  }

  // http://localhost:5002/api/Project/1/getAllAttachments
  getAllFilesForProject(projectId: number) : Observable<Attachment[]>{
    return this.http.get<Attachment[]>(this.baseUrl + "/Project/" + projectId + "/getAllAttachments");
  }

  //open i delete su isti kao u task.service

  // http://localhost:5002/api/Attachment/3
  openAttachment(AttachmentId: number) : Observable<any>{
    return this.http.get<any>(this.baseUrl + "/Attachment/" + AttachmentId);
  }

  // http://localhost:5002/api/Attachment/3
  deleteAttachment(AttachmentId: number) : Observable<any>{
    return this.http.delete<any>(this.baseUrl + "/Attachment/" + AttachmentId);
  }

  // http://localhost:5002/api/Project/File/1
  AddProjectMember(projectId: number, userId: number, projectRole: number) : Observable<any> 
  {
    return this.http.post(this.baseUrl + "/ProjectMember", {projectId: projectId, userId: userId, projectRoleId: projectRole});
  }

  createNewProject(projectRequest: IAddProject) : Observable<any>
  {
    console.log("CREATE NEW PROJECT: ", projectRequest);
    return this.http.post<IAddProject>(this.baseUrl + '/Project/project/create', projectRequest);
  }

  notifyAboutNewProject(newProjectId: number)
  {
    this.newProjectSubject.next(newProjectId);
  }
}
