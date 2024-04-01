import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Task, Priority,Status,Type, ITask, ITodo } from '../models/task.model';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';


@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private baseUrl = "https://localhost:7276/api";

  constructor(private http: HttpClient) { }

  getTaskById(id: number) : Observable<Task>
  {
    return this.http.get<Task>(this.baseUrl + "/Task/" + id)
  }

  // https://localhost:7276/api/Todos/3
  getTaskTodos(id: number): Observable<ITodo[]> {
    return this.http.get<ITodo[]>(this.baseUrl + "/Todos/" + id);
  }
  

  setTaskPriority(taskId: number, priority: number): Observable<any> {
    const params = new HttpParams()
    .set('priority', priority)
    return this.http.post<any>(`${this.baseUrl}/Task/${taskId}/priority`, null, { params });
  }

  // https://localhost:7276/api/Todos/3/todos/1/toggle-status
  togleTodoStatus(taskId: number, todoId: number): Observable<any> {
    return this.http.put<any>(`${this.baseUrl}/Todos/${todoId}/todos/${taskId}/toggle-status`, null);
  }

  getTaskPriority(id: number): Observable<number> {
    return this.http.get<{ priority: number }>(this.baseUrl + "/Task/taskPriority/" + id)
      .pipe(map((response: { priority: number }) => response.priority));
  }

  /*
  addTask(addTaskRequest: ITask) : Observable<ITask>{
    return this.http.post<ITask>('/api/zaposleni', addTaskRequest)
  }
  */

  addTask(addTaskRequest: ITask){
    console.log(addTaskRequest)
  }
}
