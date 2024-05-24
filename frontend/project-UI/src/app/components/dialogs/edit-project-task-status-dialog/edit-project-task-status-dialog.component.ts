import { Component, Inject } from '@angular/core';
import {ITaskStatus, ITaskStatusFull} from '../../../models/task.model';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import {TaskService} from "../../../services/task.service";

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
      deleted: false,
      taskStatusName: "",
      taskColor: ""
    };

  constructor(
    public dialogRef: MatDialogRef<ITaskStatusFull>,
    public taskStatusService: TaskService,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.taskStatus.projectTaskStatusId = data.projectTaskStatusId;
    this.taskStatus.color = data.color;
    this.taskStatus.deleted = data.deleted;
    this.taskStatus.name = data.name;
    this.taskStatus.projectId = data.projectId;
  }

  editStatus() {
    this.taskStatus.taskStatusName = this.taskStatus.name;
    this.taskStatus.taskColor = this.taskStatus.color;
    this.taskStatusService.editTaskStatus(this.taskStatus).subscribe(
      (status) => this.dialogRef.close(status),
      (error) => console.error('Error updating task status:', error)
    );
  }

  pickColor(color: string)
  {
    this.taskStatus.color = color;
  }

  checkName():boolean
  {
    if(this.taskStatus.name.trim() == '')
      return false;

    return true;
  }

  checkFirstLetter()
  {
    const firstChar = this.taskStatus.name.charAt(0);
    if(this.taskStatus.name != '' && !firstChar?.match(/[A-Za-z]/))
      return false;

    return true;
  }
}
