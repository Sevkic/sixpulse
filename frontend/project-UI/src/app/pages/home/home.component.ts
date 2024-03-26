import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})

export class HomeComponent implements OnInit {

  selectedBox: string = '';
  tasks: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.fetchTasks(); 
    this.selectTask(this.selectedBox);
  }

  subscribe(
    next?: ((value: any[]) => void) | null | undefined,
    error?: ((error: any) => void) | null | undefined,
    complete?: (() => void) | null | undefined
  ): Subscription
  
  fetchTasks(): void {
    this.http.get<any[]>('https://localhost:7276/api/Task/User/4')
      .subscribe({
        next: (response) => {
          this.tasks = response; // Assuming your backend returns an array of tasks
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
    return daysPassed;
  }

  countPastDueTasks(): number {
    const currentDate = new Date();
    return this.tasks.filter(task => this.calculateDaysPassed(task.startTime, task.endTime) > 0).length;
}
  
  isBoxSelected(boxName: string): boolean {
    return this.selectedBox === boxName;
  }

  selectTask(boxName: string): void {
    this.selectedBox = boxName;
  }
}