
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { HomeService } from '../../services/home.service';
import { AuthService } from '../../services/auth.service';
import { TaskDto } from '../../models/task.model';
import { log } from 'console';


@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  viewTask(taskId: number) {
    this.router.navigate(['/home/tasks/task', taskId, 'details']);
  }
  

  selectedBox: string | null = null;
  tasks: TaskDto[] = [];
  taskSubscription: Subscription | undefined;
  selectedTaskType: string = 'past-due';

  constructor(private homeService: HomeService, private router: Router,  private authService: AuthService,) {}

  ngOnInit(): void {
    this.fetchTasks();
  }

  fetchTasks() {
    const token = this.authService.getAuthToken(); // Dobijanje tokena
    console.log("OVO JE TOKEN: " +token);
    if (token) {
      const decodedToken = this.authService.decodeToken(token);
      if (decodedToken && decodedToken.userId) {
        const userId = decodedToken.userId;
        this.taskSubscription = this.homeService.fetchTasks(userId).subscribe({
          next: (data) => {
            this.tasks = data;
          },
          error: (error) => {
            console.error('Error fetching tasks:', error);
          }
        });
      } else {
        console.error('User ID not found in token.');
      }
    } else {
      console.error('Token not found.');
    }
  }
  

  calculateDaysPassed(startTime: Date, endTime: Date): number {
    const timeDiff = endTime.getTime() - startTime.getTime();
    const daysPassed = Math.ceil(timeDiff / (1000 * 3600 * 24));
    return Math.abs(daysPassed);
  }

  countTasksByType(taskType: string): number {
    return this.tasks.filter(task => {
      if (taskType === 'past-due') {
        return this.calculateDaysPassed(task.startTime, task.endTime) > 0;
      } else if (taskType === 'in-progress') {
        return this.calculateDaysPassed(task.startTime, task.endTime) <= 0;
      } else if (taskType === 'upcoming') {
        return this.calculateDaysPassed(task.startTime, task.endTime) <= 0;
      } else if (taskType === 'unscheduled') {
        return this.calculateDaysPassed(task.startTime, task.endTime) <= 0;
      } 
      return true;
    }).length;
  }

  isBoxSelected(boxName: string): boolean {
    return this.selectedBox === boxName;
  }

  selectTask(boxName: string): void {
    if (this.selectedBox === boxName) {
      this.selectedBox = null;
    } else {
      this.selectedBox = boxName;
    }
  }

  isTaskVisible(task: TaskDto): boolean {
    if (!this.selectedBox) {
      return true;
    } else if (this.selectedBox === 'past-due') {
      return this.calculateDaysPassed(task.startTime, task.endTime) > 0;
    } else if (this.selectedBox === 'in-progress') {
      return this.calculateDaysPassed(task.startTime, task.endTime) <= 0;
    } else if (this.selectedBox === 'upcoming') {
      // Add your logic for 'upcoming'
      return this.calculateDaysPassed(task.startTime, task.endTime) <= 0;
    } else if (this.selectedBox === 'unscheduled') {
      // Add your logic for 'unscheduled'
      return this.calculateDaysPassed(task.startTime, task.endTime) <= 0;
    } 
    return true;
  }

}
