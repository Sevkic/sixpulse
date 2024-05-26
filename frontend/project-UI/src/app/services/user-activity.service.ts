import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Activities {
  text: string,
  created: string,
  createdBy: string,
  projectId: number,
  taskId : number,
  userId : number
  profilePictureUrl : string,
  activityType : number
}

@Injectable({
  providedIn: 'root',
})
export class UserActivityService{
  private apiUrl = 'http://localhost:5002/api/UserActivity/getUserActivities'

  constructor(private http: HttpClient) {}

  getUserActivities(username: string, token: string): Observable<Activities[]> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    return this.http.get<Activities[]>(`${this.apiUrl}?username=${username}`, { headers });
  }
}
