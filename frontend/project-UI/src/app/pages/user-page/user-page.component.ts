import { Component } from '@angular/core';
import { UserService } from '../../services/user-profile-service.service';
import { ActivatedRoute } from '@angular/router';
import { ChartModule } from 'primeng/chart';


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

  data: any;
  options: any;

  constructor(private userService: UserService, private route: ActivatedRoute) {}

  ngOnInit() {
    this.userId = Number(this.route.snapshot.paramMap.get('id'));
    this.getUserProfile();

    const documentStyle = getComputedStyle(document.documentElement);
    const textColor = documentStyle.getPropertyValue('--text-color');
    const textColorSecondary = documentStyle.getPropertyValue('--text-color-secondary');
    const surfaceBorder = documentStyle.getPropertyValue('--surface-border');
    
    this.data = {
        labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
        datasets: [
            {
                label: 'Dataset 1',
                fill: false,
                borderColor: documentStyle.getPropertyValue('--blue-500'),
                yAxisID: 'y',
                tension: 0.4,
                data: [65, 59, 80, 81, 56, 55, 10]
            },
            {
                label: 'Dataset 2',
                fill: false,
                borderColor: documentStyle.getPropertyValue('--green-500'),
                yAxisID: 'y1',
                tension: 0.4,
                data: [28, 48, 40, 19, 86, 27, 90]
            }
        ]
    };
    
    this.options = {
        stacked: false,
        maintainAspectRatio: false,
        aspectRatio: 0.6,
        plugins: {
            legend: {
                labels: {
                    color: textColor
                }
            }
        },
        scales: {
            x: {
                ticks: {
                    color: textColorSecondary
                },
                grid: {
                    color: surfaceBorder
                }
            },
            y: {
                type: 'linear',
                display: true,
                position: 'left',
                ticks: {
                    color: textColorSecondary
                },
                grid: {
                    color: surfaceBorder
                }
            },
            y1: {
                type: 'linear',
                display: true,
                position: 'right',
                ticks: {
                    color: textColorSecondary
                },
                grid: {
                    drawOnChartArea: false,
                    color: surfaceBorder
                }
            }
        }
    };
  }

  getUserProfile() {
    this.userService.getUserInfoById(this.userId).subscribe({
      next: (userData) => {
        this.user = userData;
      },
      error: (err) => {
        console.error("Error fetching user data:", err);
      }
    });
  }
}
