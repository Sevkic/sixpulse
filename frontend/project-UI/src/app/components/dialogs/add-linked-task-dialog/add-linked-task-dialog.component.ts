import { DialogRef } from '@angular/cdk/dialog';
import { Component, Inject } from '@angular/core';
import { TaskService } from '../../../services/task.service';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { formatDate } from '@angular/common';
import { ITaskStatusFull, TaskDto } from '../../../models/task.model';
import { Sort } from '@angular/material/sort';

interface TasksWithCheckStatus {
  id: number;
  checked: boolean;
}

@Component({
  selector: 'app-add-linked-task-dialog',
  templateUrl: './add-linked-task-dialog.component.html',
  styleUrl: './add-linked-task-dialog.component.css'
})
export class AddLinkedTaskDialogComponent {

  tasksWithCheckStatus: TasksWithCheckStatus[] = [];
  filtered: TaskDto[] = [];
  linked: TaskDto[];
  pageSize: number = 5;
  currentPage: number = 1;
  totalPages: number;
  sortedData: TaskDto[] = [];
  public taskStatus: ITaskStatusFull[] = [];

  constructor(
    public dialogRef: MatDialogRef<string>, 
    private taskService: TaskService,  
    @Inject(MAT_DIALOG_DATA) public data: any,
    private toastr: ToastrService
    ) 
    {
      this.tasksWithCheckStatus = data.possible_tasks.map((task: any) => ({ id: task.taskId, checked: false }));
      this.filtered = data.possible_tasks.map((task: TaskDto) => (task));
      this.taskStatus = data.projectStatuses.slice();
      this.sortedData = this.filtered.slice();
      this.totalPages = Math.ceil(this.filtered.length / this.pageSize);
      this.loadPage(this.currentPage);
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

    isChecked(taskId: number) : boolean
    {
      const taskIndex = this.tasksWithCheckStatus.findIndex(task => task.id === taskId);
      if (taskIndex !== -1) {
        return this.tasksWithCheckStatus[taskIndex].checked;
      }
      return false;
    }

    addLinkedTasks()
    {
      let addedTasks: number[] = [];

      this.tasksWithCheckStatus.map((newTask) =>
      {
        if(newTask.checked == false)
          return

        addedTasks.push(newTask.id);
      })
      console.log("DIALOG: ", addedTasks);
      this.dialogRef.close(addedTasks);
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

  public search(searchInput: string)
  {
    if(searchInput.trim() != "")
    {
      this.filtered = [];
      let regex = new RegExp(searchInput.trim(), "i");
      for(let task of this.data.possible_tasks)
      {
        if(regex.test(task.name))
        {
          this.filtered.push(task);
        }
      }
    }
    else
    {
      this.filtered = this.data.possible_tasks.map((task: TaskDto) => (task));
    }

    this.sortedData = this.filtered.slice();
    this.currentPage = 1;
    this.loadPage(this.currentPage);
  }

  loadPage(page: number) {
    const startIndex = (page - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.linked = this.sortedData.slice(startIndex, endIndex);
  }

  nextPage() {
    if (this.currentPage < Math.ceil(this.filtered.length / this.pageSize)) {
        this.currentPage++;
        this.loadPage(this.currentPage);
    }
  }

  prevPage() {
    if (this.currentPage > 1) {
        this.currentPage--;
        this.loadPage(this.currentPage);
    }
  }

  sortData(sort: Sort) {
    this.sortedData = this.filtered.slice();

    if (!sort.active || sort.direction === '') {
      this.loadPage(this.currentPage);
      return;
    }

    this.sortedData.sort((a, b) => {
      const isAsc = sort.direction === 'asc';
      switch (sort.active) {
        case 'name':
          return compare(a.name, b.name, isAsc);
        default:
          return 0;
      }
    });

    this.loadPage(this.currentPage);
  }
}

function compare(a: number | string | Date, b: number | string | Date, isAsc: boolean) {
  return (a < b ? -1 : 1) * (isAsc ? 1 : -1);
}
