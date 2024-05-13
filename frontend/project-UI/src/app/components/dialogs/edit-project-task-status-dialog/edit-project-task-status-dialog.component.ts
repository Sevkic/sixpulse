import { Component, Inject } from '@angular/core';
import { ITaskStatusFull } from '../../../models/task.model';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-edit-project-task-status-dialog',
  templateUrl: './edit-project-task-status-dialog.component.html',
  styleUrl: './edit-project-task-status-dialog.component.css'
})
export class EditProjectTaskStatusDialogComponent {

  taskStatus: ITaskStatusFull = 
    {
      projectTaskStatusId: 0, 
      projectId: 0,
      name: "",
      color: "",
      deleted: false
    };

  constructor(
    public dialogRef: MatDialogRef<ITaskStatusFull>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) { 
    this.taskStatus.projectTaskStatusId = data.projectTaskStatusId;
    this.taskStatus.color = data.color;
    this.taskStatus.deleted = data.deleted;
    this.taskStatus.name = data.name;
    this.taskStatus.projectId = data.projectId;
  }

  editStatus()
  {

  }

  pickColor(color: string)
  {
    this.taskStatus.color = color;
  }
}
