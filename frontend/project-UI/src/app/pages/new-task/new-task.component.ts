import { Component, OnInit } from '@angular/core';
import { NgxFileDropEntry, FileSystemFileEntry, FileSystemDirectoryEntry } from 'ngx-file-drop';
import { ITask, Task } from '../../models/task.model';
import { TaskService } from '../../services/task.service';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ProjectService } from '../../services/project.service';
import { Member } from '../../models/member.model';
import { Project } from '../../models/project.model';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-new-task',
  templateUrl: './new-task.component.html',
  styleUrl: './new-task.component.css'
})
export class NewTaskComponent implements OnInit{

  addTaskRequest: ITask = {
    id: 0,
    title: "",
    description: "",
    todos: [],
    attachments: [],
    assignees: [],
    responsible: 0,
    startDate: "",
    endDate: "",
    points: 0,
    priority: 0,
    subproject: 0,
    dependsOn: [],
    dependentTasks: [],
    linkedTasks: []
  }

  newTaskForm = new FormGroup({
    title: new FormControl('', [Validators.required]),
    description: new FormControl(''),
    responsible: new FormControl(0),
    startDate: new FormControl(''),
    endDate: new FormControl(''),
    priority: new FormControl(0),
    subproject: new FormControl(0),
  });

  public assigneesSelected: Member[] = [];
  public assigneesOptions: MultiselectOptions<Member>[] = [];

  public dependsOnSelected: ITask[] = [];
  public dependsOnOptions: MultiselectOptions<ITask>[] = [];

  public dependentTasksSelected: ITask[] = [];
  public dependentTasksOptions: MultiselectOptions<ITask>[] = [];

  public linkedTasksSelected: ITask[] = [];
  public linkedTasksOptions: MultiselectOptions<ITask>[] = [];

  public subprojects: Project[] = [];

  constructor(private taskService: TaskService, private projectService: ProjectService, private route: ActivatedRoute){
  }

  ngOnInit(): void 
  {
    let projectId = Number(this.route.snapshot.paramMap.get('id'));
    
    /* Inicijalizacija Assignees multiselect polja */
    this.projectService.getAllProjectMembers(projectId);

    let allProjectMemebers: Member[] = [];
    this.projectService.getAllProjectMembers(projectId).subscribe(
      {
        next: (members) => {
          allProjectMemebers = members;
        },
        error: (response) => {
          console.log(response);
        }
      }
    );

    for(let member of allProjectMemebers)
    {
      this.assigneesOptions.push({element: member, checked: false});
    }

    /* Inicijalizacija Depends On, Dependent Tasks i Linked Tasks multiselect polja */
    let allProjectTasks = this.projectService.getAllProjectTasks(1);

    for(let task of allProjectTasks)
    {
      this.dependsOnOptions.push({element: task, checked: false});
      this.dependentTasksOptions.push({element: task, checked: false});
      this.linkedTasksOptions.push({element: task, checked: false});
    }

    this.subprojects = this.projectService.getAllSubprojects(1);
  }

  addTask()
  {
    this.addTaskRequest.title = this.newTaskForm.value.title ?? "";
    this.addTaskRequest.description = this.newTaskForm.value.description ?? "";
    this.addTaskRequest.todos = this.todos;
    this.addTaskRequest.attachments = this.relativePaths();

    for(let assignee of this.assigneesSelected)
    {
      this.addTaskRequest.assignees.push(assignee.userId);
    }

    this.addTaskRequest.responsible = this.newTaskForm.value.responsible ?? 0;
    this.addTaskRequest.startDate = this.newTaskForm.value.startDate ?? "";
    this.addTaskRequest.endDate = this.newTaskForm.value.endDate ?? "";
    this.addTaskRequest.priority = this.newTaskForm.value.priority ?? 0;
    this.addTaskRequest.subproject = this.newTaskForm.value.subproject ?? 0;

    for(let task of this.dependsOnSelected)
    {
      this.addTaskRequest.dependsOn.push(task.id);
    }

    for(let task of this.dependentTasksSelected)
    {
      this.addTaskRequest.dependentTasks.push(task.id);
    }

    for(let task of this.linkedTasksSelected)
    {
      this.addTaskRequest.linkedTasks.push(task.id);
    }

    this.taskService.addTask(this.addTaskRequest);
  }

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
}


export interface MultiselectOptions<T>
{
  element: T,
  checked: boolean
}