import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { taskStatus } from '../components/board-view/board-view.component';
import { Task, TaskBoard } from '../models/task.model';
import { TaskFilter } from './filter-service.service';

@Injectable({
  providedIn: 'root'
})
export class StatusService {

  private baseUrl = "http://localhost:5002/api"


  constructor(private http: HttpClient) { }

  // http://localhost:5002/api/TaskStatus/project/24/statuses
  getAllStatuses(projectId : number): Observable<taskStatus[]>
  {
    return this.http.get<taskStatus[]>(this.baseUrl+`/TaskStatus/project/${projectId}/statuses`);
  }

  getTasksArrayByStatus(projectId: number, statusId:number,filter : TaskFilter): Observable<Task[]>
  {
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
    params = params.append('TaskStatusId', statusId);

    return this.http.get<Task[]>(this.baseUrl+"/Task/projects/"+projectId+"/tasks",{ params: params });
  }
}
