import { Component, Inject } from '@angular/core';
import { ITaskStatusFull } from '../../../models/task.model';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-edit-project-task-status-dialog',
  templateUrl: './edit-project-task-status-dialog.component.html',
  styleUrl: './edit-project-task-status-dialog.component.css'
})
export class EditProjectTaskStatusDialogComponent {

  constructor(
    public dialogRef: MatDialogRef<ITaskStatusFull>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) { }

  
}
