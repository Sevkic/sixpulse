import { DialogRef } from '@angular/cdk/dialog';
import { Component, Inject, OnInit } from '@angular/core';
import { TaskService } from '../../../services/task.service';
import { FormControl, FormGroup } from '@angular/forms';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { TaskDto, ITaskEdit } from '../../../models/task.model';

@Component({
  selector: 'app-edit-task-dialog',
  templateUrl: './edit-task-dialog.component.html',
  styleUrl: './edit-task-dialog.component.css'
})
export class EditTaskDialogComponent implements OnInit {

  taskId: number = 0;
  update: ITaskEdit = { name: "", description: "", startline: new Date(), deadline: new Date()};

  constructor(
    public dialogRef: DialogRef<string>, 
    private taskService: TaskService,  
    @Inject(MAT_DIALOG_DATA) public data: any,
    private toastr: ToastrService // Dodaj ToastrService u konstruktoru
  ) {}

  ngOnInit(): void {
    this.taskId = this.data.task.taskId;

    this.update.name = this.data.task.name;
    this.update.description = this.data.task.description;
    this.update.startline = this.data.task.startline;
    this.update.deadline = this.data.task.deadline;
  }

  public editTask()
  {
    if(this.update?.name.trim() != "")
    {
      this.taskService.editTask(this.taskId, this.update!).subscribe(
        {
          next: (response) => {
            this.dialogRef.close();
            this.toastr.success('Task successfully edited');
          },
          error: (response) => {
            console.log(response);
            this.toastr.error('Failed to edit task');
          }
        }
      );
    }
  }
}
