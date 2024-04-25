import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Task, Priority,Status,Type, ITask, ITodo, TaskMember, TaskDto, Attachment, ITaskEdit } from '../models/task.model';
import { Observable } from 'rxjs';
import { first, map } from 'rxjs/operators';


@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private baseUrl = "http://softeng.pmf.kg.ac.rs:10191/api";

  constructor(private http: HttpClient) { }

  getTaskById(id: number): Observable<TaskDto> {
    return this.http.get<TaskDto>(this.baseUrl + "/Task/tasks/" + id)
  }

  // https://softeng.pmf.kg.ac.rs:10191/api/TaskMember/3
  getMembersOfTask(id: number): Observable<TaskMember[]> {
    return this.http.get<TaskMember[]>(this.baseUrl + "/TaskMember/" + id);
  }

  // https://softeng.pmf.kg.ac.rs:10191/api/TaskMember
  addMemberToTask(userId: number, taskId: number): Observable<any> {

    const body = {
      userId: userId,
      taskId: taskId
    }

    return this.http.post<any>(this.baseUrl + "/TaskMember/", body);
  }



  // https://softeng.pmf.kg.ac.rs:10191/api/TaskMember
  removeMemberFromTask(userId: number, taskId: number): Observable<any> {

    const body = {
      userId: userId,
      taskId: taskId
    }

    return this.http.delete<any>(`${this.baseUrl}/TaskMember`, { body: body });
  }


  // https://softeng.pmf.kg.ac.rs:10191/api/Todos/3
  getTaskTodos(id: number): Observable<ITodo[]> {
    return this.http.get<ITodo[]>(this.baseUrl + "/Todos/" + id);
  }

  // https://softeng.pmf.kg.ac.rs:10191/api/Todos/3/todos/1/toggle-status
  togleTodoStatus(taskId: number, todoId: number): Observable<any> {
    return this.http.put<any>(this.baseUrl + "/Todos/" + todoId + "/todos/" + taskId + "/toggle-status", null);
  }

  // https://softeng.pmf.kg.ac.rs:10191/api/Todos/3/todos
  addTodoToTask(taskId: number, description: string): Observable<any> {
    const requestBody = { description: description };
    return this.http.post(this.baseUrl + "/Todos/" + taskId + "/todos", requestBody)
  }

  //https://softeng.pmf.kg.ac.rs:10191/api/Todos/3/todos/2
  deleteTodo(taskId: number, todoId: number): Observable<any> {
    return this.http.delete<any>(this.baseUrl + "/Todos/" + todoId + "/todos/" + taskId);
  }

  // https://softeng.pmf.kg.ac.rs:10191/api/Task/tasks/3/priority
  getTaskPriority(id: number): Observable<number> {
    return this.http.get<{ priority: number }>(this.baseUrl + "/Task/tasks/" + id + "/priority")
      .pipe(map((response: { priority: number }) => response.priority));
  }

  // https://softeng.pmf.kg.ac.rs:10191/api/Task/tasks/3/priority/2/set
  setTaskPriority(taskId: number, priority: number): Observable<any> {
    return this.http.post<any>(this.baseUrl + "/Task/tasks/" + taskId + "/priority/" + priority + "/set", null,);
  }

  // http://softeng.pmf.kg.ac.rs:10191/api/Task/tasks/1/status/2/set
  setTaskStatus(taskId: number, new_status: number) : Observable<any>
  {
    return this.http.post<any>(this.baseUrl + "/Task/tasks/" + taskId + "/status/" + new_status + "/set", null);
  }

  // https://softeng.pmf.kg.ac.rs:10191/api/Task/tasks/3/blockedBy
  getBlockedByTasks(taskId: number): Observable<TaskDto[]> {
    return this.http.get<TaskDto[]>(this.baseUrl + "/Task/tasks/" + taskId + "/blockedBy");
  }

  // https://softeng.pmf.kg.ac.rs:10191/api/Task/tasks/4/blocked
  getBlockingTasks(taskId: number): Observable<TaskDto[]> {
    return this.http.get<TaskDto[]>(this.baseUrl + "/Task/tasks/" + taskId + "/blocked");
  }

  // https://softeng.pmf.kg.ac.rs:10191/api/Task/tasks/3/linked
  getLinkedTasks(taskId: number): Observable<TaskDto[]> {
    return this.http.get<TaskDto[]>(this.baseUrl + "/Task/tasks/" + taskId + "/linked");
  }

  //https://softeng.pmf.kg.ac.rs:10191/api/Task/tasks/block
  blockTask(fromTaskId: number, toTaskId: number): Observable<any> {
    const body = { fromTaskId: fromTaskId, toTaskId: toTaskId };

    return this.http.post<any>(this.baseUrl + "/Task/tasks/block", body);
  }

  // https://softeng.pmf.kg.ac.rs:10191/api/Task/tasks/unblock
  unblockTask(fromTaskId: number, toTaskId: number): Observable<any> {
    const body = { fromTaskId: fromTaskId, toTaskId: toTaskId };

    return this.http.post<any>(this.baseUrl + "/Task/tasks/unblock", body);
  }

  // https://softeng.pmf.kg.ac.rs:10191/api/Task/tasks/link
  linkTask(firstTaskId: number, secondTaskid: number): Observable<any> {

    const body = {
      firstTaskId: firstTaskId,
      secondTaskId: secondTaskid
    }

    return this.http.post<any>(this.baseUrl + "/Task/tasks/link", body)
  }

  unlinkTask(firstTaskId: number, secondTaskid: number): Observable<any> {

    const body = {
      firstTaskId: firstTaskId,
      secondTaskId: secondTaskid
    }

    return this.http.delete<any>(this.baseUrl + "/Task/tasks/link", { body: body })
  }

  // https://softeng.pmf.kg.ac.rs:10191/api/Gantt/Date/Task/{id}
  updateTaskDatGantt(taskId : number,start : number,end : number) : Observable<any>
  {
    const body = { start : start, end : end};

    return this.http.put<any>(this.baseUrl + "/Gantt/Date/Task/" + taskId,body);    
  }

  // http://softeng.pmf.kg.ac.rs:10191/api/tasks/${taskId}/upload
  uploadTaskFile(taskId: number, file: File) {
    const formData = new FormData();
    formData.append('file', file);

    return this.http.post(this.baseUrl + "/Task/tasks/" + taskId + "/upload", formData);
  }

  // http://softeng.pmf.kg.ac.rs:10191/api/Task/2/getAllAttachments
  getAllFilesForTask(taskId: number) : Observable<Attachment[]>{
    return this.http.get<Attachment[]>(this.baseUrl + "/Task/" + taskId + "/getAllAttachments");
  }

  // http://softeng.pmf.kg.ac.rs:10191/api/Attachment/3
  openAttachment(AttachmentId: number) : Observable<any>{
    return this.http.get<any>(this.baseUrl + "/Attachment/" + AttachmentId);
  }

   // http://softeng.pmf.kg.ac.rs:10191/api/Attachment/3
    deleteAttachment(AttachmentId: number) : Observable<any>{
    return this.http.delete<any>(this.baseUrl + "/Attachment/" + AttachmentId);
  }


  /*
  addTask(addTaskRequest: ITask) : Observable<ITask>{
    return this.http.post<ITask>('/api/zaposleni', addTaskRequest)
  }
  */

  addTask(addTaskRequest: ITask) {
    console.log(addTaskRequest)
  }

  //http://softeng.pmf.kg.ac.rs:10191/api/Task/1
  editTask(taskId: number, taskDetails: ITaskEdit) : Observable<any>
  {
    return this.http.put<any>(this.baseUrl + '/Task/' + taskId, taskDetails);
  }

  // http://softeng.pmf.kg.ac.rs:10191/api/TaskMember/updateResponsibleAssignee
  updateResponsibleAssignee(taskId: number, userId: number) : Observable<any>
  {
    const update = {
      userId: userId,
      taskId: taskId
    }

    return this.http.post<any>(this.baseUrl + "/TaskMember/updateResponsibleAssignee", update)
  }


  getProjectTasks(id: number): Observable<TaskDto[]> {
    return this.http.get<TaskDto[]>(this.baseUrl + "/Task/projects/" + id + "/tasks");
  }

  getTaskStatusesOnProject(projecId: number)
  {
    return this.http.get<ITask[]>(this.baseUrl + "/TaskStatus/project/"+ projecId +"/statuses");
  }
  getAllTaskForUser(userId: number)
  {
    return this.http.get<ITask[]>(this.baseUrl + "/Task/user/" + userId + "/tasks");
  }
}
