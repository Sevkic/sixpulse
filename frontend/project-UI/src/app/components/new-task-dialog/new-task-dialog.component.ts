import { DialogRef, DIALOG_DATA } from '@angular/cdk/dialog';
import { Component, Inject } from '@angular/core';
import { FormControl, FormGroup, FormsModule } from '@angular/forms';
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
    FormsModule,
    MaterialModule,
    NgxFileDropModule,
    CommonModule]
})
export class NewTaskDialogComponent {

  newTaskForm = new FormGroup({
    title: new FormControl(''),
    priority: new FormControl(''),
    subproject: new FormControl(''),
    startDate: new FormControl(''),
    endDate: new FormControl(''),
    description: new FormControl(''),
    todos: new FormControl(''),
    responsible: new FormControl(''),
    assignees: new FormControl(''),
    blockedBy: new FormControl(''),
    blocks: new FormControl(''),
    attachments: new FormControl('')
  });
  
  constructor(
    public dialogRef: DialogRef<string>
  ) {}

  //DRAG AND DROP
  public files: NgxFileDropEntry[] = [];

  public dropped(files: NgxFileDropEntry[]) {
    for (const droppedFile of files) {

      // Is it a file?
      if (droppedFile.fileEntry.isFile) {
        const fileEntry = droppedFile.fileEntry as FileSystemFileEntry;
        fileEntry.file((file: File) => {

          // Here you can access the real file
          console.log(droppedFile.relativePath, file);
          this.files.push(droppedFile);
          /**
          // You could upload it like this:
          const formData = new FormData()
          formData.append('logo', file, relativePath)

          // Headers
          const headers = new HttpHeaders({
            'security-token': 'mytoken'
          })

          this.http.post('https://mybackend.com/api/upload/sanitize-and-save-logo', formData, { headers: headers, responseType: 'blob' })
          .subscribe(data => {
            // Sanitized logo returned from backend
          })
          **/

        });
      } else {
        // It was a directory (empty directories are added, otherwise only files)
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
