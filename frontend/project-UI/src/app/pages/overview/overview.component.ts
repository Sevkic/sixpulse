import { Component, Input, OnInit } from '@angular/core';
import { ProjectService } from '../../services/project.service';
import { ITask } from '../../models/task.model';
import { TaskService } from '../../services/task.service';
import { Observable } from 'rxjs';
import { Project } from '../../models/project.model';
import { Member } from '../../models/member.model';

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
    this.loadChartData('PROJECT PROGRESS');
    this.loadProjectData(this.selectedProjectId);
    this.getAllAvailableProjects();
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

  loadProjectData(projectId: number) {
    this.selectedProjectId = projectId;

    this.taskService.getTaskStatusesOnProject(projectId).subscribe((data: ITask[]) => {
      this.statuses = data;
    });

    this.projectService.getAllProjectTasks(projectId).subscribe(
      (tasks: ITask[]) => {
          this.taskPriorityData = this.calculatePrioritiesCount(tasks);
      },
      (error) => {
          console.error('Greška prilikom dobijanja podataka:', error);
      }
  );
    this.projectService.getAllMembersForProject(this.selectedProjectId).subscribe((members: Member[]) => {
      this.projectMembers = members;
    });


    this.projectMembers.forEach(user => {
      this.taskService.getAllTaskForUser(user.userId).subscribe((tasks: ITask[]) => {
        this.userTasksCount.push({ firstName: user.firstName, taskCount: tasks.length });
      });
    });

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
