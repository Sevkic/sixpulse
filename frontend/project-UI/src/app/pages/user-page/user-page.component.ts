import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/user-profile-service.service';
import { ActivatedRoute } from '@angular/router';
import { Chart } from 'angular-highcharts';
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
export class UserPageComponent implements OnInit {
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
  chart: Chart;

  constructor(
    private userService: UserService,
    private route: ActivatedRoute,
    private userActivityService: UserActivityService,
    private authService: AuthService,
  ) {}

  ngOnInit() {
    this.token = this.authService.getAuthToken();
    this.userId = Number(this.route.snapshot.paramMap.get('id'));
    this.getUserProfile();

    // Inicijalizacija grafikona sa praznim podacima dok se aktivnosti ne učitaju
    this.chart = new Chart({
      chart: {
        type: 'line'
      },
      title: {
        text: 'Number of activities per day'
      },
      credits: {
        enabled: false
      },
      xAxis: {
        categories: []
      },
      yAxis: {
        title: {
          text: 'Number of Activities'
        }
      },
      series: [
        {
          type: 'line',
          name: 'Activities',
          data: []
        }
      ]
    });
  }

  getUserProfile() {
    this.userService.getUserInfoById(this.userId).subscribe({
      next: (userData) => {
        this.user = userData;
        if (this.token != null) {
          this.userActivityService.getUserActivities(this.user.username, this.token).subscribe({
            next: (data: Activities[]) => {
              this.activities = data;
              this.prepareChartData();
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

  prepareChartData() {
    // Ekstraktovanje datuma i brojanje aktivnosti po danu
    const activityCountByDate: { [key: string]: number } = {};

    this.activities.forEach(activity => {
      const date = new Date(activity.created).toLocaleDateString();
      if (!activityCountByDate[date]) {
        activityCountByDate[date] = 0;
      }
      activityCountByDate[date]++;
    });

    // Priprema podataka za grafikon
    const dates = Object.keys(activityCountByDate).sort((a, b) => new Date(a).getTime() - new Date(b).getTime());
    const activityCounts = dates.map(date => activityCountByDate[date]);

    

    // Ažuriranje grafikona
    this.chart = new Chart({
      chart: {
        type: 'line'
      },
      title: {
        text: 'Number of activities per day'
      },
      credits: {
        enabled: false
      },
      xAxis: {
        categories: dates
      },
      yAxis: {
        title: {
          text: 'Number of Activities'
        }
      },
      series: [
        {
          type: 'line',
          name: 'Activities',
          data: activityCounts
        }
      ]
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
