import { DialogRef, DIALOG_DATA } from '@angular/cdk/dialog';
import { Component, Inject, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MaterialModule } from '../../material/material.module';
import { NgxFileDropModule } from 'ngx-file-drop';
import { NgxFileDropEntry, FileSystemFileEntry, FileSystemDirectoryEntry } from 'ngx-file-drop';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-new-task-dialog',
  standalone: true,
  templateUrl: './new-task-dialog.component.html',
  styleUrl: './new-task-dialog.component.css',
  imports: [
    MaterialModule,
    NgxFileDropModule,
    CommonModule,
    ReactiveFormsModule]
})
export class NewTaskDialogComponent {

  fb = inject(FormBuilder)

  newTaskForm = this.fb.group({
    title: [(''), Validators.required],
    priority: [(''), Validators.required],
    subproject: [(''), Validators.required],
    startDate: [(''), Validators.required],
    endDate: [(''), Validators.required],
    description: [(''), Validators.required],
    todos: [['']],
    responsible: [(''), Validators.required],
    assignees: [[''], [Validators.required, Validators.minLength(1)]],
    blockedBy: [['']],
    blocking: [['']],
    attachments: [['']]
  });
  
  constructor(public dialogRef: DialogRef<string>, fb: FormBuilder) {}

  public createTask(){
    this.newTaskForm.controls.todos.setValue(this.todos);
    this.newTaskForm.controls.assignees.setValue(this.assignees);
    this.newTaskForm.controls.blockedBy.setValue(this.blockedBy);
    this.newTaskForm.controls.blocking.setValue(this.blocking);

    console.log("reactive form submitted");
    console.log(this.newTaskForm.controls);
  }

  public validateInputs(){
    if(this.newTaskForm.valid){
      this.createTask();
    }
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

  //todos
  public todos: string[] = [];

  public addToDo(input:HTMLInputElement, todo: string){
    if(todo.trim().length > 0)
      this.todos.push(todo);
    input.value = "";
  }

  public removeToDo(todo: string){
    let index = this.todos.indexOf(todo);
    this.todos.splice(index, 1);
    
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

}
