import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Task, Priority,Status,Type, ITask, ITodo, TaskMember, TaskDto, Attachment, ITaskEdit, ITaskPriority } from '../models/task.model';
import { Observable } from 'rxjs';
import { first, map } from 'rxjs/operators';
import { AddTaskToProjectDto } from '../models/addTaskToProjectDto';
import { Project } from '../models/project.model';


@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private baseUrl = "http://softeng.pmf.kg.ac.rs:10191/api";

  constructor(private http: HttpClient) { }

  getResponsibleImage(id:number) : Observable<any>
  {
    return this.http.get<any>(this.baseUrl+"/Attachment/"+id)
  }

  getTaskById(id: number) : Observable<TaskDto>
  {
    return this.http.get<TaskDto>(this.baseUrl + "/Task/tasks/" + id)
  }
  addSubproject(subprojectData: any): Observable<any>{
    return this.http.post<Project>(this.baseUrl + "/Project/project/create", subprojectData)
  }

  addTaskToProject(taskDto : AddTaskToProjectDto)
  {
    console.log("Evo mee");
    return this.http.post<any>(this.baseUrl + "/ProjectTask/add",taskDto);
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
    return this.http.put<any>(this.baseUrl + "/Todos/" + todoId + "/todos/" + taskId, {});
  }

  // https://softeng.pmf.kg.ac.rs:10191/api/Task/tasks/3/priority
  getTaskPriority(id: number): Observable<number> {
    return this.http.get<{ priority: number }>(this.baseUrl + "/Task/tasks/" + id + "/priority")
      .pipe(map((response: { priority: number }) => response.priority));
  }

  getAllTaskPriorities(): Observable<ITaskPriority[]> {
    return this.http.get<number[]>(this.baseUrl + "/Task/tasks/priorities").pipe(
      map((priorities: number[]) => this.mapPriorities(priorities))
    );
  }

  getAllTaskPriorities(): Observable<ITaskPriority[]> {
    return this.http.get<number[]>(this.baseUrl + "/Task/tasks/priorities").pipe(
      map((priorities: number[]) => this.mapPriorities(priorities))
    );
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

    const send = {
      firstTaskId: firstTaskId,
      secondTaskId: secondTaskid
    }
    console.log('UNLINK TASK BODY: ', send);
    return this.http.post<any>(this.baseUrl + "/Task/tasks/delete/link", send)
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
    return this.http.put<any>(this.baseUrl + "/Attachment/delete/" + AttachmentId, {});
  }


  /*
  addTask(addTaskRequest: ITask) : Observable<ITask>{
    return this.http.post<ITask>('/api/zaposleni', addTaskRequest)
  }
  */

  addTask(addTaskRequest: ITask){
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
