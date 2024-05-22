import { Component, Input, OnInit } from '@angular/core';
import { Task, TaskBoard } from '../../models/task.model';
import { StatusService } from '../../services/status.service';
import { TaskService } from '../../services/task.service';
import { Project } from '../../models/project.model';
import { ProjectService } from '../../services/project.service';
import { ActivatedRoute, Router } from '@angular/router';
import { User } from '../../models/user.model';
import { UserService } from '../../services/user-profile-service.service';
import { FilterServiceService, TaskFilter } from '../../services/filter-service.service';
import { GlobalRole, ProjectRole } from '../../models/enums';
import { AuthService } from '../../services/auth.service';
import { Dialog } from '@angular/cdk/dialog';
import { AddProjectTaskStatusDialogComponent } from '../add-project-task-status-dialog/add-project-task-status-dialog.component';
import { LoadingService } from '../../services/loading.service';

export interface taskStatus{
  projectTaskStatusId: number,
  name: string,
  tasks: Task[];
}

@Component({
  selector: 'app-board-view',
  templateUrl: './board-view.component.html',
  styleUrl: './board-view.component.css'
})
export class BoardViewComponent implements OnInit{

  statusi : taskStatus[];
  medjuNiz: Task[] = [];
  currentBox!: Task;
  projectId: number;
  user: User;
  ParentProject: Project;
  filters: TaskFilter


  userProjectRole: ProjectRole = ProjectRole.UNDEFINED;
  roleEnum = ProjectRole;

  constructor(private statusService: StatusService,
              private taskService: TaskService,
              private projectService: ProjectService,
              private route: ActivatedRoute,
              private userService: UserService,
              private filterService : FilterServiceService,
              private router: Router,
              protected authService: AuthService,
              public dialog: Dialog,
              private loadingService: LoadingService) {}

  ngOnInit(){
    //ucitavanje parent projekta (main projekta)
    this.projectId = Number(this.route.snapshot.paramMap.get('id'));
    console.log("OVO JE PROJEKAT ID: "+this.projectId);
    this.projectService.getProjectById(this.projectId).subscribe(val => this.ParentProject = val);


    //ucitavanje dodatog taska na board-view komponentu bez refreshovanja

    this.projectService.newTaskSubject.subscribe(
      (newTaskId) =>
      {
       this.taskService.getTaskById(newTaskId).subscribe(
        {
          next: (task) =>
          {
            console.log("NOVI TASK USPESNO UCITAN: ", task);
            for(let status of this.statusi)
              {
                if(status.name === task.statusName)
                  status.tasks.push(task);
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

    this.projectService.newStatusSubject.subscribe(
      (response) =>
      {
        this.loadingService.showLoader();
        this.statusService.getAllStatuses(this.projectId).subscribe(
          {
            next: (nizStatusa) => {this.statusi = nizStatusa
              this.statusi.forEach((s, index) => {
                s.tasks = [];
                this.statusService.getTasksArrayByStatus(this.projectId,s.projectTaskStatusId,this.filters).subscribe(
                  {
                    next: (niz) =>
                    {
                      s.tasks = niz

                      if(index + 1 == this.statusi.length)
                      {
                        this.loadingService.hideLoader();
                        console.log("KRAJ DOVLACENJA TASKOVA ZA STATUSE"); 
                      }
                    },
                    error: (error) =>
                    {
                      console.log("Error fetching tasks for status: ", s.projectTaskStatusId); 
                    }
                  }
                );
              });
            },
            error: (response) => {
              console.log("Error fetching statuses!");
            }
          }
        );
      }
    );

    this.filterService.getFilters().subscribe((filter: TaskFilter | null) => {
      this.filters = filter as TaskFilter;
      this.fetchTasks();
    });

    this.authService.getProjectRole(this.projectId).subscribe(
      {
        next: (response) => {
          this.userProjectRole = response;
          console.log("PROJECT COMPONENT USER PROJECT ROLE: ", this.userProjectRole);
        }
    });
  }

  fetchTasks()
  {
    this.statusService.getAllStatuses(this.projectId).subscribe(nizStatusa => {this.statusi = nizStatusa
      this.statusi.forEach(s => {
        s.tasks = [];
        this.statusService.getTasksArrayByStatus(this.projectId,s.projectTaskStatusId,this.filters).subscribe(niz => s.tasks = niz);
      });
    });
  }

  getPriority(task: Task): string
  {
    return task.priority;
  }

  //TODO odredjivanje parent projekta, slike(?) i ukloniti hardkodovanje za projekat

  getSubProject(task: Task)
  {
    //this.projectService.getProjectById(this.projectId).subscribe(val => this.ParentProject = val);
    if(this.ParentProject && task.projectTitle != this.ParentProject.name)
    {
      return task.projectTitle;
    }
    else return '';
  }

  viewTask(id : any){
    window.open('http://localhost:4200/projects/project/'+ this.projectId +'/tasks/task/'+id+'/details')
  }

  getProfilePic(id:number)
  {
    //treba pozvati endpoint za uzimanje attachmenta
  }

  openAddTaskStatusDialog()
  {
    const dialogRef = this.dialog.open(AddProjectTaskStatusDialogComponent, {
      width: '400px', data:this.ParentProject
    });

    dialogRef.closed.subscribe(result => {
      if(result)
      {
        console.log('The dialog was closed YES');
        //location.reload();
      }
      else
      {
        console.log('The dialog was closed NO');
        //location.reload();
      }
    });

    
  }



  move(task: Task,status: taskStatus) {
    //this.medjuNiz.push(task);
    this.statusi.forEach(s => {
      remove(task,s.tasks)
    });
    status.tasks.push(task);
    this.changeStatus(task.taskId,status.projectTaskStatusId);
    //console.log(`pomeren task ${task.taskName} u listu ${status}`)
  }

  changeStatus(taskId: number, newStatusId: number)
  {
    this.taskService.setTaskStatus(taskId,newStatusId).subscribe();
  }

  count(status: taskStatus)
  {
    return status.tasks.length;
  }

}

function remove(task: Task, list: Task[]) {
  if(list.indexOf(task) != -1){
    list.splice(list.indexOf(task),1)
  }
}

