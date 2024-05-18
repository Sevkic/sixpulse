import { Component, OnChanges, OnInit, SimpleChanges, Input } from '@angular/core';
import { TaskService } from '../../services/task.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ISubprojectTasks, ITaskStatus, ITaskStatusFull, ITaskDto } from '../../models/task.model';
import { ProjectService } from '../../services/project.service';
import { ISubproject, Project } from '../../models/project.model';
import { response } from 'express';
import { LoadingService } from '../../services/loading.service';
import { Sort } from '@angular/material/sort';
import { FilterServiceService, TaskFilter } from '../../services/filter-service.service';

@Component({
  selector: 'app-task-list-view',
  templateUrl: './task-list-view.component.html',
  styleUrl: './task-list-view.component.css'
})
export class TaskListViewComponent implements OnInit, OnChanges{

  taskDueDate: number[] = [];
  projectId: number;
  project: Project | undefined;
  taskStatuses: ITaskStatusFull[] = [];
  subprojectTaskList: ISubprojectTasks[] = [];
  sortedData: ISubprojectTasks[] = [];
  filters: TaskFilter

  @Input() refresh: boolean = false;

  constructor(
    private taskService: TaskService, 
    private projectService: ProjectService, 
    private route: ActivatedRoute,
    private router : Router,
    private loadingService: LoadingService,
    private filterService : FilterServiceService) {
  }

  filterName : string = "";

  ngOnInit() {
    //this.loadData();
    this.projectService.newTaskSubject.subscribe(
      (newTaskId) =>
      {
       this.taskService.getTaskById(newTaskId).subscribe(
        {
          next: (task) =>
          {
            console.log("NOVI TASK USPESNO UCITAN: ", task);
            for(let sub of this.subprojectTaskList)
            {
              if(sub.subproject.id == task.projectId)
              {
                sub.tasks.push(task);  
                
                for(let sub of this.sortedData)
                {
                  if(sub.subproject.id == task.projectId)
                  {
                    sub.tasks.push(task);
                    break;
                  }
                }

                this.loadingService.hideLoader(); ///////// 
                break;
              }
            }
          },
          error: (response) =>
          {
            console.log("NOVI TASK NIJE UCITAN: ", response);
          }
        }
       ); 
      }
    );

    this.filterService.getFilters().subscribe((filter: TaskFilter | null) => {
      this.filters = filter as TaskFilter;
      this.getTasks();
    });

  }

  getTasks(){
    this.subprojectTaskList.forEach((list, index) =>
    {
      this.taskService.getProjectTasks(list.subproject.id,this.filters).subscribe(
        {
          next: (tasks) => {
            list.tasks = tasks.filter(task => task.projectId == list.subproject.id);
            
            for(let item of this.sortedData)
            {
              if(item.subproject.id == list.subproject.id)
              {
                item.tasks = list.tasks.slice();
                break;
              }
            }
          },
          error: (response) => {
            console.log(response);
          }
        }
      );
    })
    console.log("SUBPROJECT TASK LIST: ", this.subprojectTaskList);
  }

  getProjectInfo() {
    this.projectService.getProjectById(this.projectId).subscribe(res => {
      if (res) {
        this.project = res;
      }
    });
  }

  viewTask(id : any){
    this.router.navigate(['projects/project/'+ this.projectId +'/tasks/task/' + id + '/details'])
  }

  projectView(id : any){
    this.router.navigate(['projects/project/' + id + '/details'])
  }
  /*
  getFilteredTasks(){
    return this.tasks.filter(task => task.name.toLowerCase().includes(this.filterName.toLowerCase()));
  }

  subprojectTasks(subprojectId: number) : TaskDto[]
  {
    return this.tasks.filter(task => task.projectId == subprojectId);
  }
  */
  abs(num: number)
  {
    if(num < 0)
      return num * -1;

    return num;
  }

  loadData()
  {
    this.projectId = this.route.snapshot.params['id'];

    this.projectService.getProjectById(this.projectId).subscribe(
      {
        next: (response) => {
          this.project = response;
          this.subprojectTaskList = [];
          this.subprojectTaskList.push({subproject: {id: this.projectId, name: this.project!.name}, tasks: []});

          this.projectService.getAllSubprojectsForProject(this.projectId).subscribe(
            {
              next: (subprojects) => {
                for(let sub of subprojects)
                {
                  this.subprojectTaskList.push({subproject: {id: sub.id, name: sub.name}, tasks: []});
                }

                if(this.subprojectTaskList.length != 0)
                {
                  this.subprojectTaskList.sort((s1, s2) => s1.subproject.id < s2.subproject.id? -1 : 1);

                  this.sortedData = [];
                  for(let item of this.subprojectTaskList)
                  {
                    this.sortedData.push({subproject: item.subproject, tasks: []});
                  }

                  this.getTasks();
                }
              },
              error: (response) => {
                console.log(response);
              }
            }
          ); 

          this.projectService.getProjectTaskStatus(this.projectId).subscribe(
            {
              next: (statuses) => {
                this.taskStatuses = statuses;
              },
              error: (response) => {
                console.log(response);
              }
            }
          )
        },
        error: (response) => {
          console.log(response);
        }
      }
    );
    
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log("NGONCHANGES: ", this.refresh);
    this.loadData();
  }

  sortData(sort: Sort) {
    //ako se sortedData prvo inijalizuje na [], onda se zatvore accordioni
    //mora da se radi slice za nizove, inače je samo referenca na isti niz
    this.subprojectTaskList.forEach((list, index) =>
      {
        this.sortedData[index].tasks = list.tasks.slice();
      }
    );

    if (!sort.active || sort.direction === '') {
      return;
    }
  
    for(let sub of this.sortedData)
    {
      sub.tasks.sort((a, b) => {
        const isAsc = sort.direction === 'asc';
        switch (sort.active) {
          case 'title':
            return compare(a.name, b.name, isAsc);
          case 'priority':
            return compare(a.priority, b.priority, isAsc);
          default:
            return 0;
        }
      });
    }
  }

  getStatusBarColor(process: number): string {
    const percentage = process * 100;
    if (percentage < 20) {
        return '#DC143C';
    } else if (percentage < 70) {
        return 'orange';
    } else {
        return '#7FFF00';
    }
  }

  getTaskStatus(task: ITaskDto): { status: string; color: string } {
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
}

function compare(a: number | string, b: number | string, isAsc: boolean) {
  return (a < b ? -1 : 1) * (isAsc ? 1 : -1);
}