  import { Component, Input, OnInit} from '@angular/core';
  import { ProjectService } from '../../services/project.service';
  import { ITask } from '../../models/task.model';
import { TaskService } from '../../services/task.service';

  @Component({
    selector: 'app-overview',
    templateUrl: './overview.component.html',
    styleUrls: ['./overview.component.css']
  })
  export class OverviewComponent {

    @Input() chartData: number[] = [];
    @Input() chartTitle: string = '';
    @Input() chartX: string[] = [];
    @Input() chartY: string = '';
    @Input() chartType: string = '';

    selectedTab: string = 'PROJECT PROGRESS';
    public priorities : number[] = [1,2,3];
    tasks: ITask[] = [];
    statuses: ITask[] = [];

    taskPriorityData = [0,0,0];

    constructor(
      private projectService: ProjectService,
      private taskService: TaskService
    ){}

    ngOnInit()
    {
      this.loadChartData('PROJECT PROGRESS');
      this.taskPriorityData = this.calculatePrioritiesCount(this.getAllTaskFromProject(1));
      this.statuses = this.getAllTaskStatusForProject(1);
    }


    selectTab(tabName: string) {
      this.selectedTab = tabName;
      this.loadChartData(tabName);
    }

    loadChartData(tabName: string) {
      if (tabName === 'PROJECT PROGRESS') {
        this.chartData = [10, 20, 30];
        this.chartTitle = 'PROJECT PROGRESS';
        this.chartX = [];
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

    getAllTaskStatusForProject(projectId: number)
    {
      return this.projectService.getProjectStatus(projectId);
    }
    getAllTaskFromProject(projectId: number) {
      return this.projectService.getAllProjectTasks(projectId);
    }

    calculatePrioritiesCount(tasks: ITask[]): number[] {
      const counts = [0, 0, 0];
      tasks.forEach(task => {
        counts[task.priority - 1]++;
      });
      return counts;
    }
  }
