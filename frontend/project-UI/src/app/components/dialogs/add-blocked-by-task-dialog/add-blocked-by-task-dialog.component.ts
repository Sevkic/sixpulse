import { DialogRef } from '@angular/cdk/dialog';
import { Component, Inject } from '@angular/core';
import { TaskService } from '../../../services/task.service';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';

interface TasksWithCheckStatus {
  id: number;
  checked: boolean;
}

@Component({
  selector: 'app-add-blocked-by-task-dialog',
  templateUrl: './add-blocked-by-task-dialog.component.html',
  styleUrl: './add-blocked-by-task-dialog.component.css'
})
export class AddBlockedByTaskDialogComponent {

  tasksWithCheckStatus: TasksWithCheckStatus[] = [];


  constructor(
    public dialogRef: DialogRef<string>, 
    private taskService: TaskService,  
    @Inject(MAT_DIALOG_DATA) public data: any,
    private toastr: ToastrService
    ) 
    {
      this.tasksWithCheckStatus = data.possible_tasks.map((task: any) => ({ id: task.taskId, checked: false }));
      console.log(this.tasksWithCheckStatus)
    }

    checkTask(taskId: number): void {
      const TaskIndex = this.tasksWithCheckStatus.findIndex(task => task.id === taskId);
      if (TaskIndex !== -1) {
        this.tasksWithCheckStatus[TaskIndex].checked = !this.tasksWithCheckStatus[TaskIndex].checked;
      }
    }
  
    hasCheckedTasks(): boolean {
      return this.tasksWithCheckStatus.some(task => task.checked);
    }
  
    addBlockedByTasks()
    {
       this.tasksWithCheckStatus.map((newTask) =>
       {
        if(newTask.checked == false)
          return

        if (this.data.toBeBlocked !== undefined) {
          this.taskService.blockTask(newTask.id,this.data.toBeBlocked).subscribe(
          {
            next: (response: any) => {
              this.toastr.success('Successfully added task to be blocked by');
              this.dialogRef.close();
            },
            error: (error) => {
              this.toastr.error('Failed to add task to be blocked by');
              this.toastr.success('Unsuccessfully added task to be blocked by');
            }
          });
          
          }
       })
    }

}
