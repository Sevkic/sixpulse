import { Component, OnInit } from '@angular/core';
import { UserActivityService, Notification } from '../../services/user-activity.service';
import { AuthService } from '../../services/auth.service';
import { UserService } from '../../services/user-profile-service.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-user-activity-box',
  templateUrl: './user-activity-box.component.html',
  styleUrls: ['./user-activity-box.component.css'],
})
export class UserActivityBoxComponent implements OnInit {
  notifications: Notification[] = []; 
  userId: number | null = null;
  token: string | null = null;
  userNames: {[key: string]: Observable<any>} = {}; // Object to cache user names

  constructor(
    private userActivityService: UserActivityService,
    private authService: AuthService,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    this.token = this.authService.getAuthToken();
    const currentUser = this.authService.getCurrentUser(); 
  
    if (currentUser) {
      this.userId = currentUser.nameid;
      //this.loadNotifications();
    }
  }
  
  loadNotifications(): void {
    if (this.userId !== null && this.token !== null) {
      this.userActivityService.getUserNotifications(this.userId, this.token).subscribe({
        next: (data: Notification[]) => {
          this.notifications = data; 
          console.log(this.notifications);
        },
        error: (error) => {
          console.error('Greška pri dobijanju obaveštenja:', error); 
        },
        complete: () => {
          console.log('Završeno učitavanje obaveštenja');
        },
      });
    } else {
      console.error('Nema korisničkog ID-a ili tokena');
    }
  }

  // Method to get user name based on username
  getUserName(senderUsername: string): Observable<any> {
    // Check if the user name is already cached
    if (!this.userNames[senderUsername]) {
      this.userNames[senderUsername] = this.userService.getUserDetails();
      console.log( this.userNames[senderUsername] = this.userService.getUserDetails());
    }
    return this.userNames[senderUsername];
  }
  
  getTimeAgo(startTime: string): string {
    const startDate = new Date(startTime);
    const now = new Date();
    const differenceInMillis = now.getTime() - startDate.getTime();

    const minutes = Math.floor(differenceInMillis / 1000 / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) {
      return `${days} day(s) ago`;
    } else if (hours > 0) {
      return `${hours} hour(s) ago`;
    } else {
      return `${minutes} minute(s) ago`;
    }
  }

}
