import { DialogRef } from '@angular/cdk/dialog';
import { Component, Inject } from '@angular/core';
import { TaskService } from '../../../services/task.service';
import { ToastrService } from 'ngx-toastr';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-delete-blocked-task-dialog',
  templateUrl: './delete-blocked-task-dialog.component.html',
  styleUrl: './delete-blocked-task-dialog.component.css'
})
export class DeleteBlockedTaskDialogComponent {

  constructor(
    public dialogRef: DialogRef<string>, 
    private taskService: TaskService,  
    @Inject(MAT_DIALOG_DATA) public data: any,
    private toastr: ToastrService
    )
    {}

}
