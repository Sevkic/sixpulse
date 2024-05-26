import { Component, Input, OnInit } from '@angular/core';
import { ProjectService } from '../../services/project.service';
import {IProjectTaskStatus, ITask, ITaskStatus, ITaskStatusFull, Task} from '../../models/task.model';
import { TaskService } from '../../services/task.service';
import {filter, forkJoin, map, Observable} from 'rxjs';
import { Project } from '../../models/project.model';
import { Member } from '../../models/member.model';
import { count } from 'console';
import {TaskStatus, taskStatus} from "../../models/ProjectTaskStatus";
import {ActivityType, UserActivity} from "../../models/userActivity";
import {UserService} from "../../services/user-profile-service.service";
import {ActivatedRoute, NavigationEnd, Router} from "@angular/router";
import { Project as PaginationProject } from '../../models/project.model';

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
  @Input() chartType: string = 'line';

  selectedTab: string = 'TASK STATUS';
  selectedProject: number;
  statuses: taskStatus[] = [];
  defaultStatuses: taskStatus[] = [
    {
      "id": 1,
      "name": "ACTIVE"
    },
    {
      "id": 2,
      "name": "ON HOLD"
    },
    {
      "id": 3,
      "name": "CLOSED"
    }
  ]
  taskStatuses: taskStatus[];
  projects: Project[] = [];
  taskPriorityData: number[] = [];
  projectMembers: Member[] = [];
  userTasksCount: { firstName: string, taskCount: number }[] = [];
  projectTasks: any[] | undefined;
  taskByStatus: { [status: string]: number };
  taskCountByStatus: any[] = [];
  deadlines: {};
  defaultDeadlines = {"PAST DUE":0,"IN PROGRESS":0,"UPCOMING":0,"UNSCHEDULED":0};
  projectActivites: UserActivity[];
  paginationProject : PaginationProject[] = [];
  p: number = 1;
  itemsPerPage: number = 10;

  constructor(
    private projectService: ProjectService,
    private taskService: TaskService,
    private userService: UserService,
    private router: Router,
    private activatedRoute: ActivatedRoute,
  ) { }

  ngOnInit() {
    this.getAllAvailableProjects();
    this.taskStatuses = this.defaultStatuses;
  }



  selectTab(tabName: string) {
    this.selectedTab = tabName;
    this.loadChartData(tabName);
  }


/*

*/

loadChartData(tabName: string) {
  if (tabName === 'PROJECT PROGRESS') {
    this.chartData = [1]
    this.chartTitle = 'PROJECT PROGRESS';
    this.chartX = [];
    this.chartY = 'Number of tasks';
    this.chartType = 'column';
  } else if (tabName === 'TASK STATUS') {
    this.chartData = this.taskCountByStatus.map(taskStatus => taskStatus.count).sort((a,b) => a.id - b.id);
    this.chartTitle = 'TASK STATUS';
    this.chartX = this.defaultStatuses.filter(status => status.name).map(status => status.name);
    this.chartY = 'Number of tasks';
    this.chartType = 'column';
  } else if (tabName === 'TASK PRIORITY') {
    this.chartData = this.taskPriorityData;
    this.chartTitle = 'TASK PRIORITY';
    this.chartX = ['Low', 'Medium', 'High'];
    this.chartY = 'Number of tasks';
    this.chartType = 'column';
  } else if (tabName == 'USER TASK LOAD') {
    this.chartData = this.userTasksCount.map(member => member.taskCount);
    this.chartTitle = 'USER TASK LOAD';
    this.chartX = this.userTasksCount.map(member => member.firstName);
    this.chartY = 'Number assigned tasks';
    this.chartType = 'column';
  } else if (tabName == 'DEAD LINES') {
    this.chartData = Object.values(this.deadlines);
    this.chartTitle = 'DEAD LINES';
    this.chartX = Object.keys(this.deadlines);
    this.chartY = 'Number of tasks';
    this.chartType = 'column';
  }

  }

  async loadProjectData(projectId: number) {
    this.selectedProject = projectId;
    try {

      this.getAllProjectTaskStatusesWithIdAndName(projectId).subscribe(statuses => {
        if(this.taskStatuses != null)
        {
          this.defaultStatuses = this.taskStatuses;
          this.defaultStatuses = this.defaultStatuses.concat(statuses);
        }
      });

      this.projectTasks = await this.projectService.getAllProjectTasks(projectId).toPromise();

      this.taskCountByStatus = [];
      this.taskCountByStatus = this.defaultStatuses.map(status => {
        const count = this.projectTasks?.filter(task => task.statusId === status.id).length || 0;
        return { statusId: status.id, count: count };
      });

      this.deadlines = this.projectTasks?.reduce((acc, task) => {
        const status = this.getTaskStatus(task.startTime, task.endTime);
        if (this.defaultDeadlines.hasOwnProperty(status)) {
          acc[status] = (acc[status] || 0) + 1;
        }
        return acc;
      }, {...this.defaultDeadlines});

      this.taskByStatus = {
        done: this.projectTasks?.filter(task => task.statusId === 4).length || 0
      };

      if (this.projectTasks) {
        this.taskPriorityData = this.calculatePrioritiesCount(this.projectTasks);
      } else {
        console.error('Greška prilikom dohvatanja zadataka: Podaci su prazni.');
        return;
      }


      const membersData = await this.projectService.getAllMembersForProject(projectId).toPromise();
      if (membersData) {
        this.projectMembers = membersData;
        this.userTasksCount = [];

        const userTasksObservables = this.projectMembers.map(user =>
          this.taskService.getAllTaskForUser(user.userId)
        );

        forkJoin(userTasksObservables).subscribe((results: any[]) => {

          results.forEach((userTasks, index) => {
            const user = this.projectMembers[index];
            this.userTasksCount.push({ firstName: user.firstName, taskCount: userTasks.length });
          });

          this.loadChartData(this.selectedTab);
        });

        this.getAllProjectActivities(projectId);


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
      this.paginationProject = data;
      this.selectedProject = this.projects.reduce((prev,curr) => {
        return (prev.id < curr.id) ? prev : curr;
      }).id;

      this.loadProjectData(this.selectedProject);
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

  getAllProjectTaskStatusesWithIdAndName(projectId: number): Observable<taskStatus[]> {
    return this.projectService.getProjectTaskStatus(projectId).pipe(
      map(statuses => statuses.map(status => ({
        id: status.projectTaskStatusId,
        name: status.name,
      })))
    );
  }

  getTaskStatus(startDateStr: string, endDateStr: string): TaskStatus {
  const currentDate = new Date();
  const startDate = new Date(startDateStr);
  const endDate = new Date(endDateStr);

  if (endDate < currentDate) {
    return TaskStatus.PAST_DUE;
  } else if (startDate.getDate() - currentDate.getDate() <= 7) {
    return TaskStatus.UPCOMING;
  } else if (startDate <= currentDate && endDate > currentDate) {
    return TaskStatus.IN_PROGRESS;
  } else {
    return TaskStatus.UNSCHEDULED;
  }

}


  getAllProjectActivities(projectId: number): void {
    console.log("Pozvanooo");
    this.projectService.getAllProjectActivities(projectId).subscribe(
      activities => {
        this.projectActivites = activities.map(activity => {
          /*
          this.userService.getImage(activity.profilePictureUrl).subscribe(
            (imageByte: Blob) => {
              const imageURL = URL.createObjectURL(imageByte);
              activity.profilePictureUrl = imageURL;
              activity.date = new Date(activity.created.split('T')[0].trim());
            },
            error => {
              console.log('Error fetching image:', error);
            }
          );
          */
          return activity;
        });
      },
      error => {
        console.log('Error fetching activities:', error);
      }
    );
  }
  formatDate(date: Date | string): string {
    if (!date) return '';

    const currentDate = new Date();
    const inputDate = new Date(date);

    const timeDifference = currentDate.getTime() - inputDate.getTime();
    const secondsDifference = Math.floor(timeDifference / 1000);
    const minutesDifference = Math.floor(secondsDifference / 60);
    const hoursDifference = Math.floor(minutesDifference / 60);
    const daysDifference = Math.floor(hoursDifference / 24);

    if (daysDifference > 0) {
      if (daysDifference === 1) {
        return 'Yesterday';
      } else {
        return inputDate.toLocaleDateString();
      }
    } else if (hoursDifference > 0) {
      return `${hoursDifference} hour${hoursDifference > 1 ? 's' : ''} ago`;
    } else if (minutesDifference > 0) {
      return `${minutesDifference} minute${minutesDifference > 1 ? 's' : ''} ago`;
    } else {
      return 'Just now';
    }
  }

  goTo(activity: UserActivity) {
    if (activity.taskId != 0) {
      const url = this.router.serializeUrl(this.router.createUrlTree(['/projects/project/' +activity.projectId + '/tasks/task/'+ activity.taskId+ '/details']));
      window.open(url, '_blank');
      console.log(url);
    } else if (activity.projectId) {
      const url = this.router.serializeUrl(this.router.createUrlTree(['/projects/project/'+ activity.projectId +'/details']));
      window.open(url, '_blank');
    } else {
      console.error('Ni taskId ni projectId nisu definisani u aktivnosti.');
    }
  }

  getActivityIcon(type: ActivityType): string {
    switch (type) {
      case ActivityType.Comment:
        return "fas fa-comment";
      case ActivityType.AddToProject:
        return "fas fa-plus-circle";
      case ActivityType.AssignTask:
        return "fas fa-tasks";
      case ActivityType.ChangeTaskStatus:
        return "fas fa-exchange-alt";
      case ActivityType.ChangeProjectStatus:
        return "fas fa-project-diagram";
      default:
        return "fas fa-question-circle";
    }
  }

  getProjectTitle(projectId: number)
  {
    let p = this.projects.find(pr => pr.id == projectId);
    if(p)
    {
      return p.name; 
    }
    else
    {
      return "";
    }
  }
}


