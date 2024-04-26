import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { taskStatus } from '../components/board-view/board-view.component';
import { Task, TaskBoard } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class StatusService {

  private baseUrl = "http://localhost:5002/api"
  

  constructor(private http: HttpClient) { }

  getAllStatuses(): Observable<taskStatus[]>
  {
    return this.http.get<taskStatus[]>(this.baseUrl+"/Task/tasks/statuses");
  }

  getTasksArrayByStatus(projectId: number, statusId:number): Observable<Task[]>
  {
    return this.http.get<Task[]>(this.baseUrl+"/Task/projects/"+projectId+"/tasks?TaskStatusId="+statusId);
  }
}
