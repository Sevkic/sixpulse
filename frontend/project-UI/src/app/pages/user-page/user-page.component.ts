import { Component } from '@angular/core';
import { UserService } from '../../services/user-profile-service.service';
import { ActivatedRoute } from '@angular/router';
import { ChartModule } from 'primeng/chart';
import { Activities, UserActivityService } from '../../services/user-activity.service';
import { AuthService } from '../../services/auth.service';


export default interface UserInfoPage {
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  numberOfActiveProject: number;
  currentTaskAssigned: number;
  currentWorkload: number;
  globalRole: string;
  picture: string;
}

@Component({
  selector: 'app-user-page',
  templateUrl: './user-page.component.html',
  styleUrls: ['./user-page.component.css']
})
export class UserPageComponent {
  user: UserInfoPage = {
    firstName: '',
    lastName: '',
    username: '',
    email: '',
    numberOfActiveProject: 0,
    currentTaskAssigned: 0,
    currentWorkload: 0,
    globalRole: '',
    picture: ''
  };

  userId: number;
  token: string | null = null;
  activities: Activities[] = []; 


  data: any;
  options: any;

  constructor(private userService: UserService,
     private route: ActivatedRoute,
     private userActivityService: UserActivityService,
     private authService: AuthService,

    ) {}

  ngOnInit() {
    this.token = this.authService.getAuthToken();
    this.userId = Number(this.route.snapshot.paramMap.get('id'));
    this.getUserProfile();
    
  }

  getUserProfile() {
    this.userService.getUserInfoById(this.userId).subscribe({
      next: (userData) => {
        this.user = userData;
        if(this.token != null)
          {
            this.userActivityService.getUserActivities(this.user.username, this.token).subscribe({
              next: (data: Activities[]) => {
                this.activities = data; 
              },
              error: (error) => {
                console.error('Greška pri dobijanju obaveštenja:', error); 
              },
              complete: () => {
                console.log('Završeno učitavanje obaveštenja');
              },
            });
          }
      },
      error: (err) => {
        console.error("Error fetching user data:", err);
      }
    });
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
