import { Component } from '@angular/core';
import { NgxFileDropEntry, FileSystemFileEntry, FileSystemDirectoryEntry } from 'ngx-file-drop';

@Component({
  selector: 'app-new-task',
  templateUrl: './new-task.component.html',
  styleUrl: './new-task.component.css'
})
export class NewTaskComponent {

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
}
