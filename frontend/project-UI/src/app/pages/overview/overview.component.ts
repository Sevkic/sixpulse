import { Component, Input, OnInit } from '@angular/core';
import { ProjectService } from '../../services/project.service';
import { ITask } from '../../models/task.model';
import { TaskService } from '../../services/task.service';
import { Observable } from 'rxjs';
import { Project } from '../../models/project.model';
import { Member } from '../../models/member.model';
import { count } from 'console';

@Component({
  selector: 'app-overview',
  templateUrl: './overview.component.html',
  styleUrls: ['./overview.component.css'],
})
export class OverviewComponent implements OnInit {

  @Input() chartData: number[] = [];
  @Input() chartTitle: string = '';
  @Input() chartX: string[] = [];
  @Input() chartY: string = '';
  @Input() chartType: string = '';

  selectedTab: string = 'PROJECT PROGRESS';
  priorities: number[] = [1, 2, 3];
  statuses: ITask[] = [];
  projects: Project[] = [];
  taskPriorityData: number[] = [];
  projectMembers: Member[] = [];
  selectedProjectId: number = 1;
  userTasksCount: { firstName: string, taskCount: number }[] = [];


  constructor(
    private projectService: ProjectService,
    private taskService: TaskService,
  ) { }

  ngOnInit() {
    this.loadProjectData(this.selectedProjectId);
    this.getAllAvailableProjects();
    this.loadChartData(this.selectedTab);
  }

  selectTab(tabName: string) {
    this.selectedTab = tabName;
    this.loadChartData(tabName);
  }

    loadChartData(tabName: string) {
      if (tabName === 'PROJECT PROGRESS') {
        this.chartData = this.userTasksCount.map(member => member.taskCount);
        this.chartTitle = 'PROJECT PROGRESS';
        this.chartX = this.userTasksCount.map(member => member.firstName);
        console.log(this.chartX);
        this.chartY = 'Y axis';
        this.chartType = 'column';
    } else if (tabName === 'TASK STATUS') {
      this.chartData = [5, 15, 25];
      this.chartTitle = 'TASK STATUS';
      this.chartX = [];
      this.chartY = 'Y axis';
      this.chartType = 'column';
    } else if (tabName === 'TASK PRIORITY') {
      this.chartData = this.taskPriorityData;
      this.chartTitle = 'TASK PRIORITY';
      this.chartX = ['Low', 'Medium', 'High'];
      this.chartY = 'Number of tasks';
      this.chartType = 'column';
    } else if (tabName == 'USER TASK LOAD') {
      this.chartData = [1, 1, 1];
      this.chartTitle = 'USER TASK LOAD';
      this.chartX = [];
      this.chartY = 'Y axis';
      this.chartType = 'column';
    } else if (tabName == 'DEAD LINES') {
      this.chartData = [10, 15, 30];
      this.chartTitle = 'DEAD LINES';
      this.chartX = ['X axis'];
      this.chartY = 'Y axis';
      this.chartType = 'column';
    }
  }

  async loadProjectData(projectId: number) {
    this.selectedProjectId = projectId;

    try {

      const statusesData = await this.taskService.getTaskStatusesOnProject(projectId).toPromise();
      if (statusesData) {
        this.statuses = statusesData;
      } else {
        console.error('Greška prilikom dohvatanja statusa: Podaci su prazni.');
        return;
      }
  
      const tasksData = await this.projectService.getAllProjectTasks(projectId).toPromise();
      if (tasksData) {
        this.taskPriorityData = this.calculatePrioritiesCount(tasksData);
      } else {
        console.error('Greška prilikom dohvatanja zadataka: Podaci su prazni.');
        return;
      }
  

      const membersData = await this.projectService.getAllMembersForProject(projectId).toPromise();
      if (membersData) {
        this.projectMembers = membersData;
      
        this.projectMembers.forEach(async (user) => {
          try {
            const tasksData = await this.taskService.getAllTaskForUser(user.userId).toPromise();
            if (tasksData) {
              this.userTasksCount.push({ firstName: user.firstName, taskCount: tasksData.length });
            } else {
              console.error('Greška prilikom dohvatanja zadataka za korisnika:', user.firstName);
            }
          } catch (error) {
            console.error('Greška prilikom dohvatanja zadataka za korisnika:', user.firstName, error);
          }

        });


        console.log(this.userTasksCount);
      
        this.loadChartData(this.selectedTab);
  
    }
   } catch (error) {
      console.error('Greška prilikom dobijanja podataka:', error);
    }

  }


  calculatePrioritiesCount(tasks: ITask[]): number[] {
    const counts = [0, 0, 0];
    tasks.forEach(task => {
      counts[task.priority - 1]++;
    });
    return counts;
  }

  getAllAvailableProjects() {
    this.projectService.getAllProjects().subscribe((data: Project[]) => {
      this.projects = data;
    });
  }

  calculateRemainingHours(endDate: string | Date): number {
    if (typeof endDate === 'string') {
      endDate = new Date(endDate);
    }
    const endDateObj = endDate as Date;
    const currentTime = new Date();
    const timeDifference = endDateObj.getTime() - currentTime.getTime();
    const hoursDifference = Math.floor(timeDifference / (1000 * 60 * 60));
    return hoursDifference;
  }
}
