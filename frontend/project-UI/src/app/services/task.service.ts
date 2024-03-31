import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Task, Priority,Status,Type, ITask, ITodo } from '../models/task.model';
import { Observable } from 'rxjs';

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

  getTaskTodos(id : number) : Observable<ITodo>
  {
    return this.http.get<ITodo>(this.baseUrl + "/Task/" + id);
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
