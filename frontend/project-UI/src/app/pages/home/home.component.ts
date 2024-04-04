import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';

interface Task {
  projectId: number;
  taskId: number;
  startTime: string;
  endTime: string;
  priority: number;
  name: string;
  project: string;
  status: string;
  statusId: number;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  viewProject(projectId: number) {
    this.router.navigate(['/projects', 'project', projectId, 'details']);
  }

  selectedBox: string | null = null;
  tasks: Task[] = [];
  taskSubscription: Subscription | undefined;
  selectedTaskType: string = 'past-due';

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit(): void {
    this.fetchTasks();
  }

  // https://localhost:7276/api/Task/user/3/tasks?pageNumber=1&pageSize=1000
  fetchTasks() {
    this.taskSubscription = this.http.get<Task[]>('http://localhost:5002/api/Task/User/3/tasks').subscribe({
      next: (data) => {
        console.log(data);
        this.tasks = data;
      },
      error: (error) => {
        console.error('Error fetching tasks:', error);
      }
    });
  }

  calculateDaysPassed(startTime: string, endTime: string): number {
    const startDateTime = new Date(startTime);
    const endDateTime = new Date(endTime);
    const timeDiff = endDateTime.getTime() - startDateTime.getTime();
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
      } else if (taskType === 'closed') {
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

  isTaskVisible(task: Task): boolean {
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
    } else if (this.selectedBox === 'closed') {
      // Add your logic for 'closed'
      return this.calculateDaysPassed(task.startTime, task.endTime) <= 0;
    }
    return true;
  }

}
