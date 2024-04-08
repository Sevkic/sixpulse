import { DialogRef } from '@angular/cdk/dialog';
import { Component, Inject } from '@angular/core';
import { TaskService } from '../../../services/task.service';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { formatDate } from '@angular/common';
import { MatTooltipModule } from '@angular/material/tooltip';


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
      console.log(data.possible_tasks)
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
              this.toastr.error('Unsuccessfully added task to be blocked by');
            }
          });
          
          }
       })
    }

    formatDate(date: string | undefined): string {
      if (!date) return '';
      const parsedDate = new Date(date);
  
      if (isNaN(parsedDate.getTime())) {
          return '';
      }
      return formatDate(parsedDate, 'yyyy-MM-dd HH:mm', 'en-US');
  }

    differenceDate(startTime: string | undefined, endTime: string | undefined): string {
      if (!startTime || !endTime) return '';
  
      const startDate = new Date(startTime);
      const endDate = new Date(endTime);
  
      if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
          // Provjeravamo jesu li parsirani datumi valjani
          return '';
      }
  
      const diffTime = Math.abs(startDate.getTime() - endDate.getTime());
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
      const diffHours = Math.floor((diffTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  
      return `${diffDays}d : ${diffHours}h`;
  }

}
