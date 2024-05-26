import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Task, Priority,Status,Type, ITask, ITodo, TaskMember, TaskDto, Attachment, ITaskEdit, ITaskPriority, ITaskDto, Comments } from '../models/task.model';
import { Observable } from 'rxjs';
import { first, map } from 'rxjs/operators';
import { AddTaskToProjectDto } from '../models/addTaskToProjectDto';
import { IProject, Project } from '../models/project.model';
import { Link } from '../pages/task-details/task-details.component';
import { AuthService } from './auth.service';
import { TaskFilter } from './filter-service.service';
import {ITaskStatusFull} from  '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private baseUrl = "http://localhost:5002/api";

  constructor(private http: HttpClient, private authService: AuthService) { }

  getResponsibleImage(id: number): Observable<any> {
    return this.http.get<any>(this.baseUrl + "/Attachment/" + id)
  }


  editTaskStatus(taskStatus: ITaskStatusFull) {
    return this.http.put<ITaskStatusFull>(this.baseUrl + "/TaskStatus/update",taskStatus );
  }

  getTaskById(id: number): Observable<any> {
    return this.http.get<any>(this.baseUrl + "/Task/tasks/" + id)
  }
  addSubproject(subprojectData: any): Observable<any> {
    const token = this.authService.getAuthToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    return this.http.post<Project>(this.baseUrl + "/Project/project/create", subprojectData, { headers })
  }

  addTaskToProject(taskDto: AddTaskToProjectDto) {
    console.log("Evo mee");
    const token = this.authService.getAuthToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    return this.http.post<any>(this.baseUrl + "/ProjectTask/add", taskDto, { headers });
  }

  // http://localhost:5002/api/TaskMember/3
  getMembersOfTask(id: number): Observable<TaskMember[]> {
    return this.http.get<TaskMember[]>(this.baseUrl + "/TaskMember/" + id);
  }

  // http://localhost:5002/api/TaskMember
  addMemberToTask(userId: number, taskId: number): Observable<any> {

    const body = {
      userId: userId,
      taskId: taskId
    }

    const token = this.authService.getAuthToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    return this.http.post<any>(this.baseUrl + "/TaskMember/", body, { headers });
  }

  // http://localhost:5002/api/TaskMember
  removeMemberFromTask(userId: number, taskId: number): Observable<any> {

    const body = {
      userId: userId,
      taskId: taskId
    }

    const token = this.authService.getAuthToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    return this.http.put<any>(`${this.baseUrl}/TaskMember`, body, { headers });
  }


  // http://localhost:5002/api/Todos/3
  getTaskTodos(id: number): Observable<ITodo[]> {
    return this.http.get<ITodo[]>(this.baseUrl + "/Todos/" + id);
  }

  // http://localhost:5002/api/Todos/3/todos/1/toggle-status
  togleTodoStatus(taskId: number, todoId: number): Observable<any> {
    const token = this.authService.getAuthToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    return this.http.put<any>(this.baseUrl + "/Todos/" + todoId + "/todos/" + taskId + "/toggle-status", null, { headers });
  }

  // http://localhost:5002/api/Todos/3/todos
  addTodoToTask(taskId: number, description: string): Observable<any> {
    const requestBody = { description: description };

    const token = this.authService.getAuthToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    return this.http.post(this.baseUrl + "/Todos/" + taskId + "/todos", requestBody, { headers })
  }

  //http://localhost:5002/api/Todos/3/todos/2
  deleteTodo(taskId: number, todoId: number): Observable<any> {
    const token = this.authService.getAuthToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.put(this.baseUrl + "/Todos/" + taskId + "/todos/" + todoId, null, { headers });
  }

  // http://localhost:5002/api/Task/tasks/3/priority
  getTaskPriority(id: number): Observable<number> {
    return this.http.get<{ priority: number }>(this.baseUrl + "/Task/tasks/" + id + "/priority")
      .pipe(map((response: { priority: number }) => response.priority));
  }

  getAllTaskPriorities(): Observable<ITaskPriority[]> {
    return this.http.get<number[]>(this.baseUrl + "/Task/tasks/priorities").pipe(
      map((priorities: number[]) => this.mapPriorities(priorities))
    );
  }

  // http://localhost:5002/api/Task/tasks/3/priority/2/set
  setTaskPriority(taskId: number, priority: number): Observable<any> {
    const token = this.authService.getAuthToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post<any>(this.baseUrl + "/Task/tasks/" + taskId + "/priority/" + priority + "/set", null, { headers });
  }

  // http://localhost:5002/api/Task/tasks/1/status/2/set
  setTaskStatus(taskId: number, new_status: number): Observable<any> {
    const token = this.authService.getAuthToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post<any>(this.baseUrl + "/Task/tasks/" + taskId + "/status/" + new_status + "/set", null, { headers });
  }

  //LINKS ON GANTT

  // http://localhost:5002/api/Link/tasks/3/FirstLinks
  getFirstLinks(taskId: number): Observable<Link[]> {
    return this.http.get<Link[]>(this.baseUrl + `/Link/tasks/${taskId}/FirstLinks`)
  }

  // http://localhost:5002/api/Link/tasks/3/SecondLinks
  getSecondsLinks(taskId: number): Observable<Link[]> {
    return this.http.get<Link[]>(this.baseUrl + `/Link/tasks/${taskId}/SecondLinks`)
  }

  // http://localhost:5002/api/Link/tasks/createLink
  makeLinkBetweenTasks(firstTaskId: number, secondTaskId: number, linkType: number): Observable<any> {
    const body = {
      firstTaskId: firstTaskId,
      secondTaskId: secondTaskId,
      type: linkType
    }

    const token = this.authService.getAuthToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    return this.http.post(this.baseUrl + `/Link/tasks/createLink`, body, { headers })
  }

  // http://localhost:5002/api/Link/tasks/deleteLink
  removeLinkBetweenTasks(firstTaskId: number, secondTaskId: number): Observable<any> {
    const data = {
      firstTaskId: firstTaskId,
      secondTaskId: secondTaskId
    }

    const token = this.authService.getAuthToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    return this.http.post(this.baseUrl + `/Link/tasks/deleteLink`, data, { headers })
  }


  // http://localhost:5002/api/Task/tasks/3/blockedBy
  getBlockedByTasks(taskId: number): Observable<TaskDto[]> {
    return this.http.get<TaskDto[]>(this.baseUrl + "/Task/tasks/" + taskId + "/blockedBy");
  }

  // http://localhost:5002/api/Task/tasks/4/blocked
  getBlockingTasks(taskId: number): Observable<TaskDto[]> {
    return this.http.get<TaskDto[]>(this.baseUrl + "/Task/tasks/" + taskId + "/blocked");
  }

  // http://localhost:5002/api/Task/tasks/3/linked
  getLinkedTasks(taskId: number): Observable<TaskDto[]> {
    return this.http.get<TaskDto[]>(this.baseUrl + "/Task/tasks/" + taskId + "/linked");
  }

  //http://localhost:5002/api/Task/tasks/block
  blockTask(fromTaskId: number, toTaskId: number): Observable<any> {
    const body = { fromTaskId: fromTaskId, toTaskId: toTaskId };


    const token = this.authService.getAuthToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    return this.http.post<any>(this.baseUrl + "/Task/tasks/block", body, { headers });
  }

  // http://localhost:5002/api/Task/tasks/unblock
  unblockTask(fromTaskId: number, toTaskId: number): Observable<any> {
    const body = { fromTaskId: fromTaskId, toTaskId: toTaskId };

    const token = this.authService.getAuthToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    return this.http.post<any>(this.baseUrl + "/Task/tasks/unblock", body, { headers });
  }

  // http://localhost:5002/api/Task/tasks/link
  linkTask(firstTaskId: number, secondTaskid: number): Observable<any> {

    const body = {
      firstTaskId: firstTaskId,
      secondTaskId: secondTaskid
    }

    const token = this.authService.getAuthToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    return this.http.post<any>(this.baseUrl + "/Task/tasks/link", body, { headers })
  }

  unlinkTask(firstTaskId: number, secondTaskid: number): Observable<any> {

    const send = {
      firstTaskId: firstTaskId,
      secondTaskId: secondTaskid
    }
    console.log('UNLINK TASK BODY: ', send);

    const token = this.authService.getAuthToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post<any>(this.baseUrl + "/Task/tasks/delete/link", send, { headers })
  }

  // http://localhost:5002/api/Gantt/Date/Task/{id}
  updateTaskDatGantt(taskId: number, start: number, end: number): Observable<any> {
    const body = { start: start, end: end };

    const token = this.authService.getAuthToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    return this.http.put<any>(this.baseUrl + "/Gantt/Date/Task/" + taskId, body, { headers });
  }

  // http://localhost:5002/api/tasks/${taskId}/upload
  uploadTaskFile(taskId: number, file: File) : Observable<any> {
    const formData = new FormData();
    formData.append('file', file);

    const token = this.authService.getAuthToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    return this.http.post(this.baseUrl + "/Task/tasks/" + taskId + "/upload", formData, { headers });
  }

  // http://localhost:5002/api/Task/2/getAllAttachments
  getAllFilesForTask(taskId: number): Observable<Attachment[]> {
    return this.http.get<Attachment[]>(this.baseUrl + "/Task/" + taskId + "/getAllAttachments");
  }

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
    return this.http.put<any>(this.baseUrl + "/Attachment/delete/" + AttachmentId, {}, { headers });
  }


  /*
  addTask(addTaskRequest: ITask) : Observable<ITask>{
    return this.http.post<ITask>('/api/zaposleni', addTaskRequest)
  }
  */

  addTask(addTaskRequest: ITask) {
    console.log(addTaskRequest)
  }

  mapPriorities(priorities: number[]): ITaskPriority[] {
    return priorities.map(priority => {
      switch (priority) {
        case 1:
          return { id: priority, name: 'Low', color: '#00FF00' };
        case 2:
          return { id: priority, name: 'Medium', color: '#FFFF00' };
        case 3:
          return { id: priority, name: 'High', color: '#FFA500' };
        case 4:
          return { id: priority, name: 'Urgent', color: '#FF0000' };
        default:
          return { id: priority, name: 'Unknown', color: '#000000' };
      }
    });
  }

  //http://localhost:5002/api/Task/1
  editTask(taskId: number, taskDetails: ITaskEdit): Observable<any> {
    const token = this.authService.getAuthToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    return this.http.put<any>(this.baseUrl + '/Task/' + taskId, taskDetails, {headers: headers});
  }

  // http://localhost:5002/api/TaskMember/updateResponsibleAssignee
  updateResponsibleAssignee(taskId: number, userId: number): Observable<any> {
    const update = {
      userId: userId,
      taskId: taskId
    }

    const token = this.authService.getAuthToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    return this.http.post<any>(this.baseUrl + "/TaskMember/updateResponsibleAssignee", update, {headers: headers})
  }


  // http://localhost:5002/api/Task/projects/1/tasks?Title=dsa&StartDate=1.1.2021&EndDate=1.1.2021&TaskStatusId=1&TaskPriority=2&Assignee=1&Assignee=2
  getProjectTasks(id: number,filter : TaskFilter): Observable<ITaskDto[]> {
    let params = new HttpParams();

    if (filter?.title) {
      params = params.append('Title', filter.title);
    }
    if (filter?.startTime) {
      params = params.append('StartDate', filter.startTime.toString());
    }
    if (filter?.endTime) {
      params = params.append('EndDate', filter.endTime.toString());
    }
    if (filter?.priority) {
      params = params.append('TaskPriority', filter.priority);
    }
    if (filter?.assigneeId) {
      params = params.append('Assignee', filter.assigneeId);
    }
    if (filter?.subprojectId) {
      params = params.append('projectId', filter.subprojectId);
    }
    if (filter?.statusId) {
      params = params.append('TaskStatusId', filter.statusId);
    }

    // Slanje GET zahtjeva sa dodatnim parametrima
    return this.http.get<ITaskDto[]>(`${this.baseUrl}/Task/projects/${id}/tasks`, { params: params });
  }

  getTaskStatusesOnProject(projecId: number)
  {
    return this.http.get<ITask[]>(this.baseUrl + "/TaskStatus/project/"+ projecId +"/statuses");
  }
  getAllTaskForUser(userId: number)
  {
    return this.http.get<ITask[]>(this.baseUrl + "/Task/projects/" + userId + "/tasks");
  }
  getAllProjectTasks(projectId: number)
  {
    return this.http.get<ITask[]>(this.baseUrl + "/Task/projects/" + projectId + "/tasks")
  }

  getMainProject(taskId: number): Observable<IProject>
  {
    return this.http.get<IProject>(this.baseUrl + "/Task/getMainProject/" + taskId);
  }

  getTaskComments(id: number): Observable<Comments[]> {
    return this.http.get<Comments[]>(this.baseUrl + "/Comment", { params: { taskId: id } });
  }

  addTaskComment(taskId: number, description: string): Observable<Comments>{

    const token = this.authService.getAuthToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    const comment = {
      TaskId: taskId,
      Description : description
    }
    return this.http.post<Comments>(this.baseUrl + "/Comment", comment, {headers});
  }

  deleteComment(commentId: number) {
    return this.http.delete(this.baseUrl + "/Comment", {params: {commentId: commentId}});
  }

  editComment(commentId: number, taskId: number, description: string) {
    const token = this.authService.getAuthToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    const comment = {
      CommentId: commentId,
      TaskId: taskId,
      Description : description
    }
    return this.http.put(this.baseUrl + "/Comment", comment, {headers});
  }

  uploadCommentFile(commentId: number, file : File) {
    const formData = new FormData();
    formData.append('file', file);
    const token = this.authService.getAuthToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    return this.http.post(this.baseUrl + "/Comment/upload/" + commentId, formData, {headers});
  }

  getFilesForComment(commentId: number): Observable<Attachment[]> {
    return this.http.get<Attachment[]>(this.baseUrl + "/Comment/getAllCommentAttachments/" + commentId)
  }
}
