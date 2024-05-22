import { DialogRef } from '@angular/cdk/dialog';
import { Component, Inject, OnInit } from '@angular/core';
import { TaskService } from '../../../services/task.service';
import { FormControl, FormGroup } from '@angular/forms';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { TaskDto, ITaskEdit } from '../../../models/task.model';
import { formatDate } from '@angular/common';

@Component({
  selector: 'app-edit-task-dialog',
  templateUrl: './edit-task-dialog.component.html',
  styleUrl: './edit-task-dialog.component.css'
})
export class EditTaskDialogComponent implements OnInit {

  taskId: number = 0;
  update: ITaskEdit = { name: "", description: "", startline: new Date(), deadline: new Date()};
  startSet: boolean = true;
  endSet: boolean = true;

  constructor(
    public dialogRef: DialogRef<string>, 
    private taskService: TaskService,  
    @Inject(MAT_DIALOG_DATA) public data: TaskDto,
    private toastr: ToastrService // Dodaj ToastrService u konstruktoru
  ) {}

  ngOnInit(): void {
    this.taskId = this.data.taskId;

    this.update.name = this.data.name;
    this.update.description = this.data.description;
    this.update.startline = this.data.startTime;
    this.update.deadline = this.data.endTime;
  }

  public checkTitle()
  {
    if(this.update.name?.trim() == '')
      return true;

    return false;
  }

  public checkDate()
  {
    if(new Date(this.update.startline) > new Date(this.update.deadline))
      return true;

    return false;
  }

  checkIsDateSet()
  {
    if(this.update.startline != null && this.update.deadline != null)
      return true;

    return false;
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

  formatSpecifiedDate(date: Date | undefined): string {
    return date ? formatDate(date, 'yyyy-MM-dd', 'en-US') : '';
  }

  changeStart(date: string)
  {
    if(date != "")
    {
      console.log(date);
      this.update.startline = new Date(date);
      console.log(this.update.startline);
      this.startSet = true;
    }
    else
    {
      console.log("START DATE prazan string");
      this.startSet = false;
    }
  }

  changeEnd(date: string)
  {
    if(date != "")
    {
      console.log(date);
      this.update.deadline = new Date(date);
      console.log(this.update.deadline);
      this.endSet = true;
    }
    else
    {
      console.log("END DATE prazan string");
      this.endSet = false;
    }
  }

  checkFirstLetter()
  {
    const firstChar = this.update.name?.charAt(0);
    if(this.update.name != '' && !firstChar?.match(/[A-Za-z]/))
      return true;

    return false;
  }
}
