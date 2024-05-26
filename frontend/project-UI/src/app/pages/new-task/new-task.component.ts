import { Component, OnInit } from '@angular/core';
import { NgxFileDropEntry, FileSystemFileEntry, FileSystemDirectoryEntry } from 'ngx-file-drop';
import { ITask, ITaskPriority, ITaskStatusFull, Task, TaskDto, TaskMember } from '../../models/task.model';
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
import { Link, TYPE } from '../task-details/task-details.component';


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
    statusId: 0,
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
    projectId: new FormControl(0),
    statusId: new FormControl(1)
  })

  taskCreated: boolean = false;

  public SecondStartToStart : Link[] = [];
  public SecondFinishToFinish : Link[] = [];
  public SecondStartToFinish : Link[] = [];
  public SecondFinishToStart : Link[] = [];

  public FirstStartToStart : Link[] = [];
  public FirstFinishToFinish : Link[] = [];
  public FirstStartToFinish : Link[] = [];
  public FirstFinishToStart : Link[] = [];

  public allTaskPriorities: ITaskPriority[] = [];

  public subprojects: Project[] = [];
  public projectId: number;
  public members: TaskMember[] = [];
  public priorities : number[] = [1,2,3];

  public mainProject: IMainProject = {id: 0, name: ""};
  public taskStatus: ITaskStatusFull[] = [];
  public selectedTaskStatus: ITaskStatusFull = 
  {
    projectTaskStatusId: 0,
    projectId: 0,
    name: 'undefined',
    color: '#ffffff',
    deleted: false,
    taskStatusName: "",
    taskColor: ""
  }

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

          this.projectService.getProjectTaskStatus(this.mainProject.id).subscribe(
            {
              next: (taskStatuses) => {
                this.taskStatus = taskStatuses;
                this.selectedTaskStatus = this.taskStatus[0];
              },
              error: (response) => {
                console.log(response);
              }
            }
          );
        },
        error: (response) => {
          console.log(response);
        }
      }
    )
  }

  checkDate()
  {
    if((this.newTaskForm.value.startDate != null && this.newTaskForm.value.endDate != null) && (new Date(this.newTaskForm.value.startDate) > new Date(this.newTaskForm.value.endDate)))
      return true;

    return false;
  }

  checkIsDateSet()
  {
    if(this.newTaskForm.value.startDate != "" && this.newTaskForm.value.endDate != "")
      return true;

    return false;
  }

  addTask() {
    this.addTaskRequest.title = this.newTaskForm.value.title ?? "";
    this.addTaskRequest.description = this.newTaskForm.value.description ?? "";
    this.addTaskRequest.toDos = this.todos ?? [];
    this.addTaskRequest.assignees = this.members.map(member => member.userId);
    this.addTaskRequest.startTime = this.newTaskForm.value.startDate ? new Date(this.newTaskForm.value.startDate) : null;
    this.addTaskRequest.endTime = this.newTaskForm.value.endDate ? new Date(this.newTaskForm.value.endDate) : null;
    this.addTaskRequest.points = 0;

    this.addTaskRequest.statusId = this.selectedTaskStatus ? this.selectedTaskStatus.projectTaskStatusId : 0; 
    console.log("ADD TASK REQ TASK STATUS: ", this.addTaskRequest.statusId);  
    
    this.addTaskRequest.projectId = this.mainProject.id;
    this.addTaskRequest.subproject = this.newTaskForm.value.subproject;
    if(this.addTaskRequest.subproject)
    {
      this.addTaskRequest.projectId = this.addTaskRequest.subproject;
    }

    this.loadingService.showLoader();
    this.taskService.addTaskToProject(this.addTaskRequest).subscribe(
      { next: async (response) => {
        console.log('Odgovor od servera:', response);

        //first
        let firstLinks: Link[] = [];
        firstLinks = firstLinks.concat(this.FirstStartToStart, this.FirstStartToFinish, this.FirstFinishToStart, this.FirstFinishToFinish);

        firstLinks.forEach((link, index) => {
          this.taskService.makeLinkBetweenTasks(response.taskId, link.taskId, link.type).subscribe({
            next: (response: any) => {
              if(index == firstLinks.length - 1)
              {
                console.log("KRAJ NIZA FIRST LINKS");
              }
            },
            error: (error) => {
              console.error('Error occurred while adding first linked task:', error);
            }
          });
        })

        //second
        let secondLinks: Link[] = [];
        secondLinks = secondLinks.concat(this.SecondStartToStart, this.SecondStartToFinish, this.SecondFinishToStart, this.SecondFinishToFinish);

        secondLinks.forEach((link, index) => {
          this.taskService.makeLinkBetweenTasks(link.taskId, response.taskId, link.type).subscribe({
            next: (response: any) => {
              if(index == secondLinks.length - 1)
              {
                console.log("KRAJ NIZA SECOND LINKS");
              }
            },
            error: (error) => {
              console.error('Error occurred while adding second linked task:', error);
            }
          });
        })

        await this.delay(500);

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

  delay(ms: number) {
    return new Promise( resolve => setTimeout(resolve, ms) );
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
      default:
        return "";
    }
  }

  ChangeTaskPriority(new_priority: number): void {
    this.addTaskRequest.priority = new_priority;
  }

  openTaskToANewTab(taskId: number)
  {
    window.open(`/projects/project/'${this.projectId}'/tasks/task/${taskId}/details`, '_blank');
  }

  // iz task-details

  deleteSecondLink(taskId : number, type: TYPE)
  {
    let array = [];

    switch(type)
    {
      case TYPE.FINISH_TO_FINISH:
        array = this.SecondFinishToFinish;
        break;
      case TYPE.FINISH_TO_START:
        array = this.SecondFinishToStart;
        break;
      case TYPE.START_TO_FINISH:
        array = this.SecondStartToFinish;
        break;
      case TYPE.START_TO_START:
        array = this.SecondStartToStart;
        break;
    }

    let index = array.findIndex(t => t.taskId == taskId);
    array.splice(index, 1);
  }

  deleteFirstLink(taskId : number, type: TYPE)
  {
    let array = [];

    switch(type)
    {
      case TYPE.FINISH_TO_FINISH:
        array = this.FirstFinishToFinish;
        break;
      case TYPE.FINISH_TO_START:
        array = this.FirstFinishToStart;
        break;
      case TYPE.START_TO_FINISH:
        array = this.FirstStartToFinish;
        break;
      case TYPE.START_TO_START:
        array = this.FirstStartToStart;
        break;
    }

    let index = array.findIndex(t => t.taskId == taskId);
    array.splice(index, 1);
  }

  // TRUE = FIRST LINK ------ FALSE - SECOND LINK
  openAddTaskToLinkDialog(type : TYPE, flag : boolean): void {
    let possible_tasks: TaskDto[] = [];
      this.projectService.getAllTasksForProject(this.projectId).subscribe(
      {
        next: (response) => {

        // uzeti samo u obzir koji ni nisu u nizu linked
        possible_tasks = response.filter(task =>
        !this.SecondStartToStart.some(link => link.taskId == task.taskId) &&
        !this.SecondFinishToFinish.some(link => link.taskId == task.taskId) &&
        !this.SecondStartToFinish.some(link => link.taskId == task.taskId) &&
        !this.SecondFinishToStart.some(link => link.taskId == task.taskId) &&
        !this.FirstStartToStart.some(link => link.taskId == task.taskId) &&
        !this.FirstFinishToFinish.some(link => link.taskId == task.taskId) &&
        !this.FirstStartToFinish.some(link => link.taskId == task.taskId) &&
        !this.FirstFinishToStart.some(link => link.taskId == task.taskId)
        )

        const dialogRef = this.dialog.open(AddLinkedTaskDialogComponent, {
          data: { possible_tasks: possible_tasks, projectStatuses: this.taskStatus }
        });

        dialogRef.afterClosed().subscribe(addedTasks => {
          if(addedTasks)
          {
            let array = [];

            if(flag)
            {
              switch(type)
              {
                case TYPE.FINISH_TO_FINISH:
                  array = this.FirstFinishToFinish;
                  break;
                case TYPE.FINISH_TO_START:
                  array = this.FirstFinishToStart;
                  break;
                case TYPE.START_TO_FINISH:
                  array = this.FirstStartToFinish;
                  break;
                case TYPE.START_TO_START:
                  array = this.FirstStartToStart;
                  break;
              }
            }
            else
            {
              switch(type)
              {
                case TYPE.FINISH_TO_FINISH:
                  array = this.SecondFinishToFinish;
                  break;
                case TYPE.FINISH_TO_START:
                  array = this.SecondFinishToStart;
                  break;
                case TYPE.START_TO_FINISH:
                  array = this.SecondStartToFinish;
                  break;
                case TYPE.START_TO_START:
                  array = this.SecondStartToStart;
                  break;
              }
            }

            addedTasks.forEach((taskId: number, index: number) =>
            {
              let task = possible_tasks.find(t => t.taskId == taskId);

              if(task)
                array.push({taskId: task.taskId, startTime: new Date, endTime: new Date, description: '', name: task.name, type: type});
            })
          }
          else
          {
            console.log("NO NEW LINKED TASKS");
          }
        });

      },
      error: (err) =>
      {
        console.error('Error occurred while fetching adding linked tasks:', err);
      }
    });
  }

  checkTitle()
  {
    if(this.newTaskForm.value.title?.trim() == '')
      return true;

    return false;
  }

  checkFirstLetter()
  {
    const firstChar = this.newTaskForm.value.title?.charAt(0);
    if(this.newTaskForm.value.title != '' && !firstChar?.match(/[A-Za-z]/))
      return true;

    return false;
  }

  setTaskStatus(statusId: number)
  {
    this.selectedTaskStatus = this.taskStatus.find(t => t.projectTaskStatusId == statusId)!;
    console.log("SELECTED TASK STATUS: ", this.selectedTaskStatus);
  }
}


export interface MultiselectOptions<T>
{
  element: T,
  checked: boolean
}
