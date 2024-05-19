import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Notification {
  notificationId: number;
  title: string;
  content: string;
  status: boolean;
  startTime: string;
  senderId: number;
  senderUsername: string;
  receiverId: number;
}

@Injectable({
  providedIn: 'root',
})
export class UserActivityService {
  private apiUrl = 'https://localhost:44365/api/Notification/User/';

  constructor(private http: HttpClient) {}

  getUserNotifications(userId: number, token: string): Observable<Notification[]> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    return this.http.get<Notification[]>(`${this.apiUrl}${userId}`, { headers });
  }
}
