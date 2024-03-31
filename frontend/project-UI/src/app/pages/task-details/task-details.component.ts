import { Component, OnInit, inject, numberAttribute } from '@angular/core';
import { TaskService } from '../../services/task.service';
import { ITodo, Task } from '../../models/task.model';
import { Dialog } from '@angular/cdk/dialog';
import { ActivatedRoute } from '@angular/router';
import { formatDate } from '@angular/common';
import { LoadingService } from '../../services/loading.service';

@Component({
  selector: 'app-task-details',
  templateUrl: './task-details.component.html',
  styleUrl: './task-details.component.css'
})
export class TaskDetailsComponent implements OnInit{

  private taskService: TaskService = inject(TaskService);
  public task?: Task | undefined;
  public todos: ITodo[] | undefined;
  taskId: number = 0;

  constructor(private route: ActivatedRoute, public dialog: Dialog,private loadingService : LoadingService)
  {}

  public ngOnInit()
  {
     this.loadingService.showLoader();

    this.taskId = Number(this.route.snapshot.paramMap.get('id'));
    console.log(this.taskId);
    this.taskService.getTaskById(this.taskId).subscribe({
        next: (task) => {
            this.task = task;
            console.log(task)
        },
        complete: () => {
          this.loadingService.hideLoader();
      }
    })
    
    this.taskService.getTaskTodos(this.taskId).subscribe(
      {
        next: (todos) => {
          this.todos = todos;
          console.log(this.todos);
        },
        error: (response) => {
          console.log(response);
        }
      }
    );
  }

  formatStartDate(date: Date | undefined): string {
    return date ? formatDate(date, 'yyyy-MM-dd HH:mm', 'en-US') : '';
  }

  formatEndDate(date: Date | undefined): string {
    return date ? formatDate(date, 'yyyy-MM-dd HH:mm', 'en-US') : '';
  }

  getCompletionPercentage(): string {
    if (!this.todos || this.todos.length === 0) {
        return "0%";
    }

    const completedTodos = this.todos.filter(todo => todo.checked).length;
    const totalTodos = this.todos.length;
    const completionPercentage = (completedTodos / totalTodos) * 100;

    return completionPercentage.toFixed(2) + "%";
  }

  getStatusBarColor(): string {
    const percentage = parseFloat(this.getCompletionPercentage().replace('%', ''));
    if (percentage < 20) {
        return 'red';
    } else if (percentage < 70) {
        return 'yellow';
    } else {
        return 'green';
    }
}


}
