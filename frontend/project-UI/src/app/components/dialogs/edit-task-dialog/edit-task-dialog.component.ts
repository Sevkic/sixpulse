import { DialogRef } from '@angular/cdk/dialog';
import { Component, Inject, OnInit } from '@angular/core';
import { TaskService } from '../../../services/task.service';
import { FormControl, FormGroup } from '@angular/forms';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { TaskDto } from '../../../models/task.model';

@Component({
  selector: 'app-edit-task-dialog',
  templateUrl: './edit-task-dialog.component.html',
  styleUrl: './edit-task-dialog.component.css'
})
export class EditTaskDialogComponent implements OnInit {

  task: TaskDto | undefined;

  constructor(
    public dialogRef: DialogRef<string>, 
    private taskService: TaskService,  
    @Inject(MAT_DIALOG_DATA) public data: any,
    private toastr: ToastrService // Dodaj ToastrService u konstruktoru
  ) {}

  ngOnInit(): void {
    this.task = this.data.task;
  }

  public editTask()
  {
    /*
    if(this.task?.name.trim() != "")
      {
        this.taskService.editTask(this.task?.taskId, this.task!).subscribe(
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
    */
  }
}
