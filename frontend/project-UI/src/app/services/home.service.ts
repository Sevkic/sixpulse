import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TaskDto } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class HomeService {

  constructor(private http: HttpClient) { }

  fetchTasks(userId: number): Observable<TaskDto[]> {
    return this.http.get<TaskDto[]>(`http://softeng.pmf.kg.ac.rs:10191/api/Task/User/${userId}/tasks`);
  }
}
