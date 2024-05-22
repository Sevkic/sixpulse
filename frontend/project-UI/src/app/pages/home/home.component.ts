import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { HomeService } from '../../services/home.service';
import { AuthService } from '../../services/auth.service';
import { TaskDto } from '../../models/task.model';
import { UserService } from '../../services/user-profile-service.service';
import { LoadingService } from '../../services/loading.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  currentUser: any;
  searchTerm: string = '';
  userName: string | undefined;
  selectedBox: string | null = null;
  tasks: TaskDto[] = [];
  taskSubscription: Subscription | undefined;
  selectedTaskType: string = 'past-due';

  constructor(
    private homeService: HomeService,
    private router: Router,
    private authService: AuthService,
    private userService: UserService,
    private loadingService: LoadingService
  ) { }

  ngOnInit(): void {
    this.fetchTasks();
    this.getUserNameFromToken();
    this.getUserProfile();
  }

  getUserNameFromToken(): void {
    const token = this.authService.getAuthToken();
    if (token) {
      const decodedToken: any = this.authService.decodeToken(token);
      this.userName = decodedToken?.unique_name;
    }
  }

  navigateToTaskDetails(projectId: number, taskId: number) {
    console.log('Navigate to task details: project: ', projectId, ' task: ', taskId);
    this.router.navigate(['projects/project/'+projectId+'/tasks/task/'+taskId+'/details']);
  }

  // http://localhost:4200/projects/project/1/details
  navigateToProjectDetails(projectId: number) {
    console.log('Navigate to project details: project: ', projectId);
    this.router.navigate(['/projects/project/'+ projectId + '/details']); 
  }

  fetchTasks() {
    const token = this.authService.getAuthToken(); // Dobijanje tokena
    if (token) {
      const decodedToken = this.authService.decodeToken(token);
      if (decodedToken && decodedToken.nameid) {
        const userId = decodedToken.nameid;
        this.taskSubscription = this.homeService.fetchTasks().subscribe({
          next: (data) => {
            // Parsiranje stringova u objekte tipa Date
            this.tasks = data.map(task => ({
              ...task,
              startTime: new Date(task.startTime),
              endTime: new Date(task.endTime)
            }));
            console.log('USER TASKS: ', this.tasks);
            this.loadingService.hideLoader();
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

  filterTasks(): void {
    if (!this.searchTerm.trim()) {
      // Ako je polje pretrage prazno, prikaži sve zadatke
      this.fetchTasks();
      return;
    }

    // Filtriraj zadatke prema imenu zadatka
    this.tasks = this.tasks.filter(task =>
      task.name.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  getUserProfile(): void {
    this.userService.getUserDetails().subscribe({
      next: (userData) => {
        this.currentUser = userData;
      },
      error: (error) => {
        console.error('An error occurred while fetching user profile:', error);
      }
    });
  }

  
  getTaskStatus(task: TaskDto): { status: string; color: string } {
    const today = new Date();
    const startTime = new Date(task.startTime);
    const endTime = new Date(task.endTime);

    // Ako task nema start date i end date, ga unscheduled
    if (!startTime && !endTime) {
      return { status: 'Unscheduled', color: 'gray' };
    }

    // Ako task ima start date nakon danasnjeg dana
    if (startTime && endTime) {
      const today = new Date();
      const daysUntilStart = Math.ceil((startTime.getTime() - today.getTime()) / (1000 * 3600 * 24));

      if (startTime > today) {
        return { status: `Upcoming in ${daysUntilStart} days`, color: 'orange' };
      }
    }

    // Ako task nema end date, izračunaj koliko dana je prošlo od start date
    if (!endTime) {
      const daysSinceStart = Math.floor((today.getTime() - startTime.getTime()) / (1000 * 3600 * 24));
      return { status: `In progress (${daysSinceStart} days)`, color: 'green' };
    }

    // Ako je danas nakon end date, task overdue
    if (today > endTime) {
      const daysOverdue = Math.floor((today.getTime() - endTime.getTime()) / (1000 * 3600 * 24));
      return { status: `${daysOverdue} days overdue`, color: 'red' };
    }

    // Ako je danas između start date i end date, task u toku
    const daysLeft = Math.floor((endTime.getTime() - today.getTime()) / (1000 * 3600 * 24));
    return { status: `In progress (${daysLeft} days left)`, color: 'green' };
  }


  countTasksByType(taskType: string): number {
    let filteredTasks: TaskDto[] = [];

    if (taskType === 'past-due') {
      filteredTasks = this.tasks.filter(task => this.getTaskStatus(task).status.includes('overdue'));
    } else if (taskType === 'in-progress') {
      filteredTasks = this.tasks.filter(task => this.getTaskStatus(task).status.includes('In progress'));
    } else if (taskType === 'upcoming') {
      filteredTasks = this.tasks.filter(task => this.getTaskStatus(task).status.includes('Upcoming'));
    } else if (taskType === 'unscheduled') {
      filteredTasks = this.tasks.filter(task => this.getTaskStatus(task).status.includes('Unscheduled'));
    } else {
      filteredTasks = this.tasks;
    }

    return filteredTasks.length;
  }

  getTaskColorIcon(task: TaskDto): string {
    const status = this.getTaskStatus(task).status;
    if (status.includes('overdue')) {
      return 'red';
    } else if (status.includes('in progress')) {
      return 'green';
    } else if (status.includes('upcoming')) {
      return 'orange';
    } else {
      return 'gray';
    }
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
    }

    const { status } = this.getTaskStatus(task);

    if (this.selectedBox === 'past-due' && status.includes('overdue')) {
      return true;
    } else if (this.selectedBox === 'in-progress' && status.includes('In progress')) {
      return true;
    } else if (this.selectedBox === 'upcoming' && status.includes('Upcoming')) {
      return true;
    } else if (this.selectedBox === 'unscheduled' && status.includes('Unscheduled')) {
      return true;
    }

    return false;
  }
  isNoTasksVisible(): boolean {
    return this.tasks.length === 0 || !this.tasks.some(task => this.isTaskVisible(task));
  }

}
