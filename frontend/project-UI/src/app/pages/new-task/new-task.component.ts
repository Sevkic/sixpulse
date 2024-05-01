import { Component, OnInit } from '@angular/core';
import { NgxFileDropEntry, FileSystemFileEntry, FileSystemDirectoryEntry } from 'ngx-file-drop';
import { ITask, ITaskPriority, Task, TaskDto, TaskMember } from '../../models/task.model';
import { TaskService } from '../../services/task.service';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ProjectService } from '../../services/project.service';
import { Member } from '../../models/member.model';
import { IMainProject, Project } from '../../models/project.model';
import { ActivatedRoute, Router } from '@angular/router';
import { AddTaskToProjectDto } from '../../models/addTaskToProjectDto';
import { link } from 'fs';
import { Dialog } from '@angular/cdk/dialog';
import { TaskAddedDialogComponent } from '../../components/task-added-dialog/task-added-dialog.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ToastrModule, ToastrService } from 'ngx-toastr';
import { MatDialog } from '@angular/material/dialog';
import { AddMemberToTaskDialogComponent } from '../../components/dialogs/add-member-to-task-dialog/add-member-to-task-dialog.component';
import { LoadingService } from '../../services/loading.service';
import { AddBlockedByTaskDialogComponent } from '../../components/dialogs/add-blocked-by-task-dialog/add-blocked-by-task-dialog.component';
import { AddBlockingTaskDialogComponent } from '../../components/dialogs/add-blocking-task-dialog/add-blocking-task-dialog.component';
import { AddLinkedTaskDialogComponent } from '../../components/dialogs/add-linked-task-dialog/add-linked-task-dialog.component';
import { NewTodoDialogComponent } from '../../components/dialogs/new-todo-dialog/new-todo-dialog.component';


@Component({
  selector: 'app-new-task',
  templateUrl: './new-task.component.html',
  styleUrl: './new-task.component.css'
})
export class NewTaskComponent implements OnInit{

  addTaskRequest: AddTaskToProjectDto = {
    title: "",
    description: "",
    responsibleId: 0,
    startTime: null,
    endTime: null,
    priority: 3,
    subproject: 0,
    projectId: null,
    statusId: 1,
    assignees: [],
    toDos: [],
    urls: [],
    blockedBy: [],
    blocking: [],
    linked: []
  };

  newTaskForm = new FormGroup({
    title: new FormControl('', [Validators.required]),
    description: new FormControl(''),
    responsible: new FormControl(0),
    startDate: new FormControl(''),
    endDate: new FormControl(''),
    priority: new FormControl(3),
    subproject: new FormControl(0),
    assignees: new FormControl([]),
    toDos: new FormControl([]),
    urls: new FormControl([]),
    blockedBy: new FormControl([]),
    blocking: new FormControl([]),
    linked: new FormControl([]),
    projectId: new FormControl(0),
    statusId: new FormControl(1)
  })

  taskCreated: boolean = false;

  public blockingTasks: TaskDto[] = [];
  public blockedBy: TaskDto[] = [];
  public linkedTasks: TaskDto[] = [];

  public allTaskPriorities: ITaskPriority[] = [];

  public subprojects: Project[] = [];
  public projectId: number;
  public members: TaskMember[] = [];
  public priorities : number[] = [1,2,3];

  public mainProject: IMainProject = {id: 0, name: ""};

  constructor(private taskService: TaskService, 
    private projectService: ProjectService, 
    private route: ActivatedRoute,
    public dialog: MatDialog,
    private toastr: ToastrService, 
    private router: Router,
    private loadingService : LoadingService
  ){
  }

  ngOnInit(): void 
  {
    this.projectId = Number(this.route.snapshot.paramMap.get('id'));
    
    /* Inicijalizacija Assignees multiselect polja */
    this.projectService.getAllProjectMembers(this.projectId);

    let allProjectMemebers: Member[] = [];
    this.projectService.getAllProjectMembers(this.projectId).subscribe(
      {
        next: (members) => {
          allProjectMemebers = members;
        },
        error: (response) => {
          console.log(response);
        }
      }
    );

    this.taskService.getAllTaskPriorities().subscribe(
      (priorities: ITaskPriority[]) => {
        this.allTaskPriorities = priorities;
      },
      (error) => {
        console.error('Greška prilikom dobijanja prioriteta:', error);
      }
    );


    this.route.paramMap.subscribe(params => {
      const projectId = Number(params.get('id'));
      this.newTaskForm.patchValue({
        projectId: projectId
      });
    });

    this.projectService.getAllSubprojects(this.projectId).subscribe(
      (response: Project[]) => {
        this.subprojects = response;
      },
      (error) => {
        console.error('Greška prilikom dobijanja podataka:', error);
      }
    );

    this.projectService.getProjectById(this.projectId).subscribe(
      {
        next: (project) => {
          this.mainProject.id = project.id;
          this.mainProject.name = project.name;

          console.log('MAIN PROJECT: ', this.mainProject);
        },
        error: (response) => {
          console.log(response);
        }
      }
    )
  }
  
  addTask() {
    this.addTaskRequest.title = this.newTaskForm.value.title ?? "";
    this.addTaskRequest.description = this.newTaskForm.value.description ?? "";
    this.addTaskRequest.toDos = this.todos ?? [];
    this.addTaskRequest.blockedBy = this.blockedBy.map(task => task.taskId);
    this.addTaskRequest.blocking = this.blockingTasks.map(task => task.taskId);
    this.addTaskRequest.linked = this.linkedTasks.map(task => task.taskId);   
    this.addTaskRequest.assignees = this.members.map(member => member.userId);
    this.addTaskRequest.startTime = this.newTaskForm.value.startDate ? new Date(this.newTaskForm.value.startDate) : null;
    this.addTaskRequest.endTime = this.newTaskForm.value.endDate ? new Date(this.newTaskForm.value.endDate) : null;

    this.addTaskRequest.projectId = this.newTaskForm.value.projectId ?? this.projectId;
    this.addTaskRequest.statusId = this.newTaskForm.value.statusId ?? null;
    this.addTaskRequest.subproject = this.newTaskForm.value.subproject;
    if(this.addTaskRequest.subproject)
    {
      this.addTaskRequest.projectId = this.addTaskRequest.subproject;
    }

    this.loadingService.showLoader();
    this.taskService.addTaskToProject(this.addTaskRequest).subscribe(
      { next: (response) => {
        console.log('Odgovor od servera:', response);
        this.taskCreated = true;
        this.projectService.notifyAboutNewTask(response.taskId);
        this.router.navigate(['projects/project/'+this.projectId]);
        this.toastr.success('New task added successfully!', 'Success');
        this.uploadFiles(response.taskId);
      },
      error: (response) => {
        console.error('Greška prilikom dodavanja zadatka:', response);
        this.loadingService.hideLoader();
      }}
    );  
  }
  
  setPoints(point: number)
  {
    this.addTaskRequest.points = point;
  }  

  /* TODOS */
  public todos: string[] = [];

  deleteTodo(index: number)
  {
    this.todos.splice(index, 1);
  }

  openAddTodoDialog(): void {
    const dialogRef = this.dialog.open(NewTodoDialogComponent);
  
    dialogRef.afterClosed().subscribe(result => {
      if(result && result.todo != '')
      {
        this.todos.push(result.todo);
      }
    });
  }

  /* DRAG AND DROP */
  public files: NgxFileDropEntry[] = [];

  public dropped(files: NgxFileDropEntry[]) 
  {
    for (const droppedFile of files) 
    {
      if (droppedFile.fileEntry.isFile) 
      {
        const fileEntry = droppedFile.fileEntry as FileSystemFileEntry;
        fileEntry.file((file: File) => 
        {
          console.log(droppedFile.relativePath, file);
          this.files.push(droppedFile);
        });
      } 
      else 
      {
        const fileEntry = droppedFile.fileEntry as FileSystemDirectoryEntry;
        console.log(droppedFile.relativePath, fileEntry);
      }
    }
  }

  public fileOver(event: Event)
  {
    console.log(event);
  }

  public fileLeave(event: Event)
  {
    console.log(event);
  }

  public removeFile(file: NgxFileDropEntry)
  {
    let index = this.files.indexOf(file);
    this.files.splice(index, 1);
  }

  relativePaths() : string[]
  {
    let fileArray = [];

    for(let file of this.files)
    {
      fileArray.push(file.relativePath);
    }

    return fileArray;
  }

  uploadFiles(taskId: number)
  {
    for (const droppedFile of this.files) 
      {
        if (droppedFile.fileEntry.isFile) 
        {
          const fileEntry = droppedFile.fileEntry as FileSystemFileEntry;
          fileEntry.file((file: File) => 
          {
            console.log(droppedFile.relativePath, file);
            this.taskService.uploadTaskFile(taskId, file).subscribe(
              { 
                next: (response) => {
                console.log('File succesfully uploaded');
              },
              error: (response) => {
                console.error('File succesfully uploaded', response);
              }}
            );
          });
        } 
        else 
        {
          const fileEntry = droppedFile.fileEntry as FileSystemDirectoryEntry;
          console.log(droppedFile.relativePath, fileEntry);
        }
      }
  }

  openAddMemberToTaskDialog(): void {
    let possible_members: Member[] = [];
    if (this.projectId !== undefined)
    {
      this.projectService.getAllMembersForProject(this.projectId).subscribe(
        {
        next: (response) => {
          possible_members = response;
          
          //dobijanje svih mogucih usera koji koji se vec ne nalaze na tasku
          possible_members = possible_members.filter(member => {
            return this.members.findIndex(existing_member => existing_member.userId === member.userId) === -1;
          });

          const dialogRef = this.dialog.open(AddMemberToTaskDialogComponent, {
            data: { members: possible_members }
          });
        
          dialogRef.afterClosed().subscribe(newMembers => {
            if(newMembers)
            {
              newMembers.forEach((newMember: number, index: number) =>
              {
                let member = possible_members[possible_members.findIndex((member: Member) => member.userId == newMember)];
                this.members.push(
                {
                  userId: member.userId,
                  firstName: member.firstName,
                  lastName: member.lastName,
                  username: "",
                  profilePhotoPath: member.profilePicture
                });

                if(index == 0 && this.addTaskRequest.responsibleId == 0)
                {
                  this.addTaskRequest.responsibleId = member.userId; 
                }
              })
  
              console.log("MEMBERS: ", this.members);
              this.loadingService.hideLoader();
            }
            else
            {
              console.log("NO ADDED MEMBERS");
            }
          });

        },
        error: (err) => 
        {
          console.error('Error occurred while fetching all tasks for project id:', err);
        }
      });
    }
  }

  deleteMemberFromTask(memberIndex : number)
  {
    this.members.splice(memberIndex, 1);
  }

  isResponsible(userId: number): boolean {
    return this.addTaskRequest.responsibleId === userId;
  }

  public setResponsibleMember(userIdString: string)
  {
    let userId = parseInt(userIdString);
    this.addTaskRequest.responsibleId = userId;
  }

  getImageUrl(priority: number): string {
    switch (priority) {
      case 1:
          return '../../assets/images/high-priority.svg';
      case 2:
        return '../../assets/images/medium-priority.svg';
      case 3:
        return '../../assets/images/low-priority.svg';
      //case 4:
      //  return '../../assets/images/priority-very low.png';
      default:
        return "";
    }
  }

  ChangeTaskPriority(new_priority: number): void {
    this.addTaskRequest.priority = new_priority;
  }

  openAddTaskToBlockedByDialog()
  {
    let possible_tasks: TaskDto[] = [];
    this.projectService.getAllTasksForProject(this.projectId).subscribe(
    {
      next: (response) => {
        // uzeti samo u obzir koji ni nisu u nizu blocked by
        possible_tasks = response.filter(task => !this.blockedBy.some(blockedTask => blockedTask.taskId === task.taskId));

        const dialogRef = this.dialog.open(AddBlockedByTaskDialogComponent, 
          { data: { possible_tasks: possible_tasks }});
        
        dialogRef.afterClosed().subscribe(addedTasks => {
          if(addedTasks)
          {
            addedTasks.forEach((taskId: number, index: number) =>
            {
              let task = possible_tasks[possible_tasks.findIndex((task: TaskDto) => task.taskId == taskId)];
              this.blockedBy.push(task);
            })

            console.log("BLOCKED BY TASKS: ", this.blockedBy);
          }
          else
          {
            console.log("NO ADDED BLOCKED BY TASKS");
          }
        });
      },
      error: (err) => 
      {
        console.error('Error occurred while fetching all tasks for project id:', err);
      }
    });
  }

  openTaskToANewTab(taskId: number)
  {
    window.open(`/home/tasks/task/${taskId}/details`, '_blank');
  }

  deleteTaskFromBlockedBy(index: number)
  {
    this.blockedBy.splice(index, 1);
  }

  openAddTaskToBlockDialog()
  {
    let possible_tasks: TaskDto[] = [];
    this.projectService.getAllTasksForProject(this.projectId).subscribe(
    {
      next: (response) => {
        // uzeti samo u obzir koji ni nisu u nizu blocking
        possible_tasks = response.filter(task => !this.blockingTasks.some(blockingTask => blockingTask.taskId === task.taskId));

        const dialogRef = this.dialog.open(AddBlockingTaskDialogComponent, 
          { data: { possible_tasks: possible_tasks }});
        
        dialogRef.afterClosed().subscribe(addedTasks => {
          if(addedTasks)
          {
            addedTasks.forEach((taskId: number, index: number) =>
            {
              let task = possible_tasks[possible_tasks.findIndex((task: TaskDto) => task.taskId == taskId)];
              this.blockingTasks.push(task);
            })

            console.log("BLOCKING TASKS: ", this.blockingTasks);
          }
          else
          {
            console.log("NO ADDED BLOCKING TASKS");
          }
        });
      },
      error: (err) => 
      {
        console.error('Error occurred while fetching all tasks for project id:', err);
      }
    });
  }

  deleteTaskFromBlocking(index: number)
  {
    this.blockingTasks.splice(index, 1);
  }

  openAddTaskToLinkDialog()
  {
    let possible_tasks: TaskDto[] = [];
    this.projectService.getAllTasksForProject(this.projectId).subscribe(
    {
      next: (response) => {
        // uzeti samo u obzir koji ni nisu u nizu blocking
        possible_tasks = response.filter(task => !this.linkedTasks.some(linkedTask => linkedTask.taskId === task.taskId));

        const dialogRef = this.dialog.open(AddLinkedTaskDialogComponent, 
          { data: { possible_tasks: possible_tasks }});
        
        dialogRef.afterClosed().subscribe(addedTasks => {
          if(addedTasks)
          {
            addedTasks.forEach((taskId: number, index: number) =>
            {
              let task = possible_tasks[possible_tasks.findIndex((task: TaskDto) => task.taskId == taskId)];
              this.linkedTasks.push(task);
            })

            console.log("LINKED TASKS: ", this.linkedTasks);
          }
          else
          {
            console.log("NO ADDED LINKED TASKS");
          }
        });
      },
      error: (err) => 
      {
        console.error('Error occurred while fetching all tasks for project id:', err);
      }
    });
  }

  deleteTaskFromLinked(index: number)
  {
    this.linkedTasks.splice(index, 1);
  }
}


export interface MultiselectOptions<T>
{
  element: T,
  checked: boolean
}