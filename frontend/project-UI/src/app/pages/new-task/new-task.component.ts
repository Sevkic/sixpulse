import { Component, OnInit } from '@angular/core';
import { NgxFileDropEntry, FileSystemFileEntry, FileSystemDirectoryEntry } from 'ngx-file-drop';
import { ITask, ITaskPriority, Task, TaskMember } from '../../models/task.model';
import { TaskService } from '../../services/task.service';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ProjectService } from '../../services/project.service';
import { Member } from '../../models/member.model';
import { Project } from '../../models/project.model';
import { ActivatedRoute, Router } from '@angular/router';
import { AddTaskToProjectDto } from '../../models/addTaskToProjectDto';
import { link } from 'fs';
import { Dialog } from '@angular/cdk/dialog';
import { TaskAddedDialogComponent } from '../../components/task-added-dialog/task-added-dialog.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ToastrModule, ToastrService } from 'ngx-toastr';
import { MatDialog } from '@angular/material/dialog';
import { AddMemberToTaskDialogComponent } from '../../components/dialogs/add-member-to-task-dialog/add-member-to-task-dialog.component';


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

  public assigneesSelected: Member[] = [];
  public assigneesOptions: MultiselectOptions<Member>[] = [];

  public dependsOnSelected: ITask[] = [];
  public dependsOnOptions: MultiselectOptions<ITask>[] = [];

  public dependentTasksSelected: ITask[] = [];
  public dependentTasksOptions: MultiselectOptions<ITask>[] = [];

  public linkedTasksSelected: ITask[] = [];
  public linkedTasksOptions: MultiselectOptions<ITask>[] = [];


  public allTaskPriorities: ITaskPriority[] = [];

  public subprojects: Project[] = [];
  public projectId: number;
  public members: TaskMember[] = [];
  public priorities : number[] = [1,2,3];

  constructor(private taskService: TaskService, private projectService: ProjectService, private route: ActivatedRoute,public dialog: MatDialog,private toastr: ToastrService, private router: Router){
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

    console.log(allProjectMemebers)
    for(let member of allProjectMemebers)
    {
      this.assigneesOptions.push({element: member, checked: false});
    }

    /* Inicijalizacija Depends On, Dependent Tasks i Linked Tasks multiselect polja */
    let allProjectTasks = this.projectService.getAllProjectTasks(this.projectId);


    allProjectTasks.subscribe(
      (tasks) => {
        for(let task of tasks)
        {
          this.dependsOnOptions.push({element: task, checked: false});
          this.dependentTasksOptions.push({element: task, checked: false});
          this.linkedTasksOptions.push({element: task, checked: false});
        }
      },
      (error) => {
        console.error('Greška prilikom dohvatanja zadataka:', error);
      }
    );


    this.projectService.getAllSubprojects(this.projectId).subscribe(
      (response: Project[]) => {
        this.subprojects = response;
      },
      (error) => {
        console.error('Greška prilikom dobijanja podataka:', error);
      }
    );
  }
  
 
  addTask() {
    this.addTaskRequest.title = this.newTaskForm.value.title ?? "";
    this.addTaskRequest.description = this.newTaskForm.value.description ?? "";
    this.addTaskRequest.toDos = this.todos ?? [];
    this.addTaskRequest.urls = this.newTaskForm.value.urls ?? [];
    this.addTaskRequest.blockedBy = this.dependsOnSelected.map(task => task.id);
    this.addTaskRequest.blocking = this.dependentTasksSelected.map(task => task.id);
    this.addTaskRequest.linked = this.linkedTasksSelected?.map((task: any) => task.id) ?? [];   
    this.addTaskRequest.assignees = this.assigneesSelected?.map(assignee => assignee.userId) ?? [];
    this.addTaskRequest.responsibleId = this.newTaskForm.value.responsible ?? 0;
    this.addTaskRequest.startTime = this.newTaskForm.value.startDate ? new Date(this.newTaskForm.value.startDate) : null;
    this.addTaskRequest.endTime = this.newTaskForm.value.endDate ? new Date(this.newTaskForm.value.endDate) : null;

    this.addTaskRequest.projectId = this.newTaskForm.value.projectId ?? this.projectId;
    this.addTaskRequest.statusId = this.newTaskForm.value.statusId ?? null;
    this.addTaskRequest.subproject = this.newTaskForm.value.subproject;
    if(this.addTaskRequest.subproject)
      {
        this.addTaskRequest.projectId = this.addTaskRequest.subproject;
      }

    this.taskService.addTaskToProject(this.addTaskRequest).subscribe(
      (response) => {
        console.log('Odgovor od servera:', response);
        this.taskCreated = true;
        this.projectService.notifyAboutNewTask(response.taskId);
        this.router.navigate(['projects/project/'+this.projectId]);
        this.toastr.success('New task added successfully!', 'Success');
      },
      (error) => {
        console.error('Greška prilikom dodavanja zadatka:', error);
      }
    );  }
  
  
  setPoints(point: number)
  {
    this.addTaskRequest.points = point;
  }  

  /* TODOS */
  public todos: string[] = [];

  public addToDo(input:HTMLInputElement, todo: string)
  {
    if(todo.trim().length > 0)
      this.todos.push(todo);
    input.value = "";
  }

  public removeToDo(todo: string)
  {
    let index = this.todos.indexOf(todo);
    this.todos.splice(index, 1);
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

  /* MULTISELECT */

  public showMultiselect(multiselect: HTMLDivElement)
  {
    if(multiselect.style.display == 'block')
      multiselect.style.display = 'none';
    else
      multiselect.style.display = 'block';
  }

  public addAssignee(element: Member)
  {
    for(let option of this.assigneesOptions)
    {
      if(option.element.userId == element.userId)
      {
        option.checked = !option.checked

        if(option.checked == true)
        {
          this.assigneesSelected.push(element);
        }
        else
        {
          this.removeAssignee(element);
        }

        break;
      }
    }
  }

  public removeAssignee(assignee: Member)
  {
    for(let i = 0; i < this.assigneesSelected.length; i++)
    {
      if(assignee.userId == this.assigneesSelected[i].userId)
      {
        this.assigneesSelected.splice(i, 1);
        break;
      }
    }

    for(let option of this.assigneesOptions)
    {
      if(option.element.userId == assignee.userId)
        option.checked = false;
    }
  }

  public addDependsOn(task: ITask){
    for(let option of this.dependsOnOptions){
      if(option.element.id == task.id)
      {
        option.checked = !option.checked

        if(option.checked == true)
        {
          this.dependsOnSelected.push(task);
        }
        else
        {
          this.removeDependsOn(task);
        }
      }
    }
  }

  public removeDependsOn(task: ITask)
  {
    for(let i = 0; i < this.dependsOnSelected.length; i++)
    {
      if(task.id == this.dependsOnSelected[i].id)
      {
        this.dependsOnSelected.splice(i, 1);
        break;
      }
    }

    for(let option of this.dependsOnOptions)
    {
      if(option.element.id == task.id)
        option.checked = false;
    }
  }

  public addDependentTasks(task: ITask){
    for(let option of this.dependentTasksOptions){
      if(option.element.id == task.id)
      {
        option.checked = !option.checked

        if(option.checked == true)
        {
          this.dependentTasksSelected.push(task);
        }
        else
        {
          this.removeDependentTasks(task);
        }
      }
    }
  }

  public removeDependentTasks(task: ITask)
  {
    for(let i = 0; i < this.dependentTasksSelected.length; i++)
    {
      if(task.id == this.dependentTasksSelected[i].id)
      {
        this.dependentTasksSelected.splice(i, 1);
        break;
      }
    }

    for(let option of this.dependentTasksOptions)
    {
      if(option.element.id == task.id)
        option.checked = false;
    }
  }

  public addLinkedTasks(task: ITask){
    for(let option of this.linkedTasksOptions){
      if(option.element.id == task.id)
      {
        option.checked = !option.checked

        if(option.checked == true)
        {
          this.linkedTasksSelected.push(task);
        }
        else
        {
          this.removeLinkedTasks(task);
        }
      }
    }
  }

  public removeLinkedTasks(task: ITask)
  {
    for(let i = 0; i < this.linkedTasksSelected.length; i++)
    {
      if(task.id == this.linkedTasksSelected[i].id)
      {
        this.linkedTasksSelected.splice(i, 1);
        break;
      }
    }

    for(let option of this.linkedTasksOptions)
    {
      if(option.element.id == task.id)
        option.checked = false;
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
}


export interface MultiselectOptions<T>
{
  element: T,
  checked: boolean
}