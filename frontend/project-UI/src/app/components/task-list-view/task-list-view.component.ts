import { Component, OnChanges, OnInit, SimpleChanges, Input } from '@angular/core';
import { TaskService } from '../../services/task.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ISubprojectTasks, ITaskStatus, TaskDto } from '../../models/task.model';
import { ProjectService } from '../../services/project.service';
import { ISubproject, Project } from '../../models/project.model';
import { response } from 'express';
import { LoadingService } from '../../services/loading.service';

@Component({
  selector: 'app-task-list-view',
  templateUrl: './task-list-view.component.html',
  styleUrl: './task-list-view.component.css'
})
export class TaskListViewComponent implements OnInit, OnChanges{

  taskDueDate: number[] = [];
  projectId: number;
  project: Project | undefined;
  taskStatuses: ITaskStatus[] = [];
  subprojectTaskList: ISubprojectTasks[] = [];

  @Input() refresh: boolean = false;

  constructor(
    private taskService: TaskService, 
    private projectService: ProjectService, 
    private route: ActivatedRoute,
    private router : Router,
    private loadingService: LoadingService) {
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
  }

  getTasks(){

    for(let list of this.subprojectTaskList)
    {
      this.taskService.getProjectTasks(list.subproject.id).subscribe(
        {
          next: (tasks) => {
            list.tasks = tasks.filter(task => task.projectId == list.subproject.id);
          },
          error: (response) => {
            console.log(response);
          }
        }
      );
    }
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
    this.router.navigate(['home/tasks/task/' + id + '/details'])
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
}
