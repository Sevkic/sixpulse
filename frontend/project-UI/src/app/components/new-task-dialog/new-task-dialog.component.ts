import { DialogRef, DIALOG_DATA } from '@angular/cdk/dialog';
import { Component, Inject } from '@angular/core';
import { FormControl, FormGroup, FormsModule } from '@angular/forms';
import { MaterialModule } from '../../material/material.module';

@Component({
  selector: 'app-new-task-dialog',
  standalone: true,
  templateUrl: './new-task-dialog.component.html',
  styleUrl: './new-task-dialog.component.css',
  imports: [
    FormsModule,
    MaterialModule]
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
}
