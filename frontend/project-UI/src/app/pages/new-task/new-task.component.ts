import { Component, OnInit } from '@angular/core';
import { NgxFileDropEntry, FileSystemFileEntry, FileSystemDirectoryEntry } from 'ngx-file-drop';
import { ITask, Task } from '../../models/task.model';
import { TaskService } from '../../services/task.service';
import { FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-new-task',
  templateUrl: './new-task.component.html',
  styleUrl: './new-task.component.css'
})
export class NewTaskComponent implements OnInit{

  addTaskRequest: ITask = {
    title: "",
    description: "",
    todos: [],
    attachments: [],
    assignees: [],
    responsible: "",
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
    title: new FormControl(''),
    description: new FormControl(''),
    responsible: new FormControl(''),
    startDate: new FormControl(''),
    endDate: new FormControl(''),
    priority: new FormControl(0),
    subproject: new FormControl(0),
  });

  constructor(private taskService: TaskService){
  }

  ngOnInit(): void {
  }

  addTask(){
    this.addTaskRequest.title = this.newTaskForm.value.title ?? "";
    this.addTaskRequest.description = this.newTaskForm.value.description ?? "";
    this.addTaskRequest.todos = this.todos;
    this.addTaskRequest.attachments = this.relativePaths();
    this.addTaskRequest.assignees = this.assignees;
    this.addTaskRequest.responsible = this.newTaskForm.value.responsible ?? "";
    this.addTaskRequest.startDate = this.newTaskForm.value.startDate ?? "";
    this.addTaskRequest.endDate = this.newTaskForm.value.endDate ?? "";
    this.addTaskRequest.priority = this.newTaskForm.value.priority ?? 0;
    this.addTaskRequest.subproject = this.newTaskForm.value.subproject ?? 0;
    this.addTaskRequest.dependsOn = this.blockedBy;
    this.addTaskRequest.dependentTasks = this.blocking;
    this.addTaskRequest.linkedTasks = this.linked;

    this.taskService.addTask(this.addTaskRequest);
  }

  setPoints(point: number){
    this.addTaskRequest.points = point;
  }

  //todos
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

  //DRAG AND DROP
  public files: NgxFileDropEntry[] = [];

  public dropped(files: NgxFileDropEntry[]) {
    for (const droppedFile of files) {

      if (droppedFile.fileEntry.isFile) {
        const fileEntry = droppedFile.fileEntry as FileSystemFileEntry;
        fileEntry.file((file: File) => {
          console.log(droppedFile.relativePath, file);
          this.files.push(droppedFile);
        });
      } else {
        const fileEntry = droppedFile.fileEntry as FileSystemDirectoryEntry;
        console.log(droppedFile.relativePath, fileEntry);
      }
    }
  }

  public fileOver(event: Event){
    console.log(event);
  }

  public fileLeave(event: Event){
    console.log(event);
  }

  public removeFile(file: NgxFileDropEntry){
    let index = this.files.indexOf(file);
    this.files.splice(index, 1);
  }

  relativePaths() : string[]{
    let fileArray = [];

    for(let file of this.files){
      fileArray.push(file.relativePath);
    }

    return fileArray;
  }

//multiselect
  public assignees: string[] = [];
  public options = [{name: "Option 1", checked: false}, {name: "Option 2", checked: false}, {name: "Option 3", checked: false}];

  public showMultiselect(multiselect: HTMLDivElement){
    if(multiselect.style.display == 'block')
      multiselect.style.display = 'none';
    else
      multiselect.style.display = 'block';
  }

  public addAssignee(span: string){
    for(let option of this.options){
      if(option.name == span)
      {
        option.checked = !option.checked

        if(option.checked == true)
        {
          this.assignees.push(span ?? "");
        }
        else
        {
          this.removeAssignee(span);
        }
      }
    }
  }

  public removeAssignee(assignee: string){
    let index = this.assignees.indexOf(assignee);
    this.assignees.splice(index, 1);

    for(let option of this.options){
      if(option.name == assignee)
        option.checked = false;
    }
  }

  public blockedBy: string[] = [];
  public optionsBlockedBy = [{title: "Option 1", checked: false}, {title: "Option 2", checked: false}, {title: "Option 3", checked: false}];

  public addBlockedBy(span: string){
    for(let option of this.optionsBlockedBy){
      if(option.title == span)
      {
        option.checked = !option.checked

        if(option.checked == true)
        {
          this.blockedBy.push(span ?? "");
        }
        else
        {
          this.removeBlockedBy(span);
        }
      }
    }
  }

  public removeBlockedBy(blocked: string){
    let index = this.blockedBy.indexOf(blocked);
    this.blockedBy.splice(index, 1);

    for(let option of this.optionsBlockedBy){
      if(option.title == blocked)
        option.checked = false;
    }
  }

  public blocking: string[] = [];
  public optionsBlocking = [{title: "Option 1", checked: false}, {title: "Option 2", checked: false}, {title: "Option 3", checked: false}];

  public addBlocking(span: string){
    for(let option of this.optionsBlocking){
      if(option.title == span)
      {
        option.checked = !option.checked

        if(option.checked == true)
        {
          this.blocking.push(span ?? "");
        }
        else
        {
          this.removeBlocking(span);
        }
      }
    }
  }

  public removeBlocking(blocked: string){
    let index = this.blocking.indexOf(blocked);
    this.blocking.splice(index, 1);

    for(let option of this.optionsBlocking){
      if(option.title == blocked)
        option.checked = false;
    }
  }

  public linked: string[] = [];
  public optionsLinked = [{title: "Option 1", checked: false}, {title: "Option 2", checked: false}, {title: "Option 3", checked: false}];

  public addLinked(span: string){
    for(let option of this.optionsLinked){
      if(option.title == span)
      {
        option.checked = !option.checked

        if(option.checked == true)
        {
          this.linked.push(span ?? "");
        }
        else
        {
          this.removeLinked(span);
        }
      }
    }
  }

  public removeLinked(blocked: string){
    let index = this.linked.indexOf(blocked);
    this.linked.splice(index, 1);

    for(let option of this.optionsLinked){
      if(option.title == blocked)
        option.checked = false;
    }
  }
}
