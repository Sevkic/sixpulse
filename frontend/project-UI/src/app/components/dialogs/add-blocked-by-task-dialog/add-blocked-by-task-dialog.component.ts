import { DialogRef } from '@angular/cdk/dialog';
import { Component, Inject } from '@angular/core';
import { TaskService } from '../../../services/task.service';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-add-blocked-by-task-dialog',
  templateUrl: './add-blocked-by-task-dialog.component.html',
  styleUrl: './add-blocked-by-task-dialog.component.css'
})
export class AddBlockedByTaskDialogComponent {

  constructor(
    public dialogRef: DialogRef<string>, 
    private taskService: TaskService,  
    @Inject(MAT_DIALOG_DATA) public data: any,
    private toastr: ToastrService
  ) {
    console.log(data.possible_tasks)
  }

}
