import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {
  IAddProject,
  IProject,
  ISubproject,
  NewProjectReturn,
  Project,
  ProjectEdit,
  ProjectStatus
} from '../models/project.model';
import { Member } from '../models/member.model';
import { Attachment, IProjectTaskStatus, ITask, ITaskStatus, ITaskStatusFull, Task, TaskDto } from '../models/task.model';
import { Observable, Subject, map } from 'rxjs';
import { GanttGroup, GanttItem } from '@worktile/gantt';
import { Subproject } from '../models/subproject.model';
import { AuthService } from './auth.service';
import { TaskFilter } from './filter-service.service';
import {UserActivity} from "../models/userActivity";

@Injectable({
  providedIn: 'root'
})
export class ProjectService {
  private baseUrl = "http://localhost:5002/api";

  private url = "http://localhost:5002/api";//Task/user/3/tasks

  newProjectSubject = new Subject<number>();

  newTaskSubject = new Subject<number>();

  newStatusSubject = new Subject<number>();

  constructor(protected http: HttpClient, private authService: AuthService) { }

  getProjectById(id: number): Observable<Project> {
    return this.http.get<Project>(this.url + "/Project/" + id)
  }

  getProjectStatus(id: number): Observable<ProjectStatus> {
    return this.http.get<ProjectStatus>(this.url + "/ProjectStatus/projectstatus/get/" + id + "/status")
  }

  getAllProjectStatus(): Observable<ProjectStatus[]> {
    return this.http.get<ProjectStatus[]>(this.url + "/ProjectStatus/projectstatus/get/allstatuses");
  }

  // https://localhost:7276/api/Task/projects/1/tasks
  getAllTasksForProject(projectId: number): Observable<TaskDto[]> {
    return this.http.get<TaskDto[]>(this.baseUrl + "/Task/projects/" + projectId + "/tasks");
  }

  // https://localhost:7276/api/ProjectMember/1
  getAllMembersForProject(projectId: number): Observable<Member[]> {
    return this.http.get<Member[]>(this.baseUrl + "/ProjectMember/" + projectId);
  }

  changeProjectStatus(projectId: number, statusId: number): Observable<any> {
    const token = this.authService.getAuthToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    return this.http.put(this.url + "/ProjectStatus/projectstatus/" + projectId, { statusId: statusId }, { headers });
  }

  editProject(projectId: number, projectDetails: ProjectEdit): Observable<any> {
    const token = this.authService.getAuthToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    return this.http.put(this.url + "/Project/" + projectId, projectDetails, { headers });
  }

  getAllSubProjectsForProjectGantt(projectId: number): Observable<GanttGroup[]> {
    return this.http.get<GanttGroup[]>(this.url + "/Gantt/Subproject/" + projectId);
  }

  getAllTasksProjectGantt(projectId : number, filters : TaskFilter) : Observable<GanttItem[]>
  {
    console.log(filters);

    return this.http.post<GanttItem[]>(this.url + "/Gantt/Tasks/" + projectId,filters || {});
  }

  addSubProject(projectDetails: Subproject) {
    const token = this.authService.getAuthToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    return this.http.post(this.url + "/Project/project/create", projectDetails, { headers });
  }

  addTaskStatusToProject(projectId: number, status: IProjectTaskStatus): Observable<any> {
    const token = this.authService.getAuthToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    return this.http.post(this.url + "/TaskStatus/add", { projectId: projectId, taskStatusName: status.taskStatusName, taskColor: status.taskColor }, { headers });
  }

  removeProjectTaskStatus(projectId: number, statusId: number): Observable<any> {
    const token = this.authService.getAuthToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    return this.http.put(this.url + "/ProjectTask/project/" + projectId + "/status/" + statusId + "/delete", null, { headers });
  }

  // http://localhost:5002/api/Project/User/filter?UserId=1
  getAllProjects(title: string = '', startDate: string = '', endDate: string = '', projectStatusId: number = 0, managerId: number = 0): Observable<Project[]> {
    let userId = this.authService.getCurrentUser().nameid;
    let url = `${this.baseUrl}/Project/User/filter?UserId=` + userId;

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
  getAllSubprojects(parentProjectId: number) {
    return this.http.get<Project[]>(this.baseUrl + `/Project/Subproject/${parentProjectId}`)
  }

  // http://localhost:5002/api/Project/Subproject/1
  getAllSubprojectsForProject(parentProjectId: number): Observable<ISubproject[]> {
    return this.http.get<ISubproject[]>(this.url + "/Project/Subproject/" + parentProjectId);
  }

  /* Proslediti id projekta */
  getAllProjectMembers(id: number): Observable<Member[]> {
    return this.http.get<Member[]>(this.url + "/ProjectMember/" + id)
  }

  /* Ovo je za odabir povezanih taskova pri kreiranju taska, mozda treba novi interfejs ili tako nesto? */
  getAllProjectTasks(projectId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/Task/projects/${projectId}/tasks`)
      .pipe(
        map((response: any) => response)
      );
  }


  getAllProjectActivities(projectId: number): Observable<UserActivity[]> {
    return this.http.get<UserActivity[]>(`${this.baseUrl}/UserActivity/getAllActivitiesOnProject?projectId=${projectId}`);
  }

  getProjectTaskStatus(projectId: number) : Observable<ITaskStatusFull[]>
  {
    return this.http.get<ITaskStatusFull[]>(this.url + "/ProjectStatus/projectstatus/" + projectId + "/taskstatuses");
  }

  // http://localhost:5002/api/ProjectStatus/projectstatus/get/allstatuses
  getAllProjectStatuses(): Observable<any[]> {
    return this.http.get<any[]>(this.url + "/ProjectStatus/projectstatus/get/allstatuses");
  }

  // http://localhost:5002/api/Project/File/1
  uploadProjectFile(projectId: number, file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);

    const token = this.authService.getAuthToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    return this.http.post(this.baseUrl + "/Project/File/" + projectId, formData, { headers });
  }

  // http://localhost:5002/api/Project/1/getAllAttachments
  getAllFilesForProject(projectId: number): Observable<Attachment[]> {
    return this.http.get<Attachment[]>(this.baseUrl + "/Project/" + projectId + "/getAllAttachments");
  }

  //open i delete su isti kao u task.service



  //open i delete su isti kao u task.service

  // http://localhost:5002/api/Attachment/3
  openAttachment(AttachmentId: number): Observable<any> {
    return this.http.get<any>(this.baseUrl + "/Attachment/" + AttachmentId);
  }

  // http://localhost:5002/api/Attachment/3
  deleteAttachment(AttachmentId: number): Observable<any> {
    const token = this.authService.getAuthToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.delete<any>(this.baseUrl + "/Attachment/" + AttachmentId, { headers });
  }

  // http://localhost:5002/api/Project/File/1
  AddProjectMember(projectId: number, userId: number, projectRole: number): Observable<any> {
    const token = this.authService.getAuthToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    return this.http.post(this.baseUrl + "/ProjectMember", { projectId: projectId, userId: userId, projectRoleId: projectRole }, { headers });
  }

  createNewProject(projectRequest: IAddProject): Observable<any> {
    console.log("CREATE NEW PROJECT: ", projectRequest);

    const token = this.authService.getAuthToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    return this.http.post<IAddProject>(this.baseUrl + '/Project/project/create', projectRequest, { headers });
  }

  notifyAboutNewProject(newProjectId: number) {
    this.newProjectSubject.next(newProjectId);
  }

  notifyAboutNewTask(newTaskId: number) {
    this.newTaskSubject.next(newTaskId);
  }

  notifyAboutNewTaskStatus(newTaskId: number) {
    this.newStatusSubject.next(newTaskId);
  }
}
