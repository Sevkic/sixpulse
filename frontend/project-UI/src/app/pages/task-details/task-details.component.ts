import { Component, OnInit, inject } from '@angular/core';
import { TaskService } from '../../services/task.service';
import { ITodo, Task } from '../../models/task.model';
import { Dialog } from '@angular/cdk/dialog';
import { ActivatedRoute } from '@angular/router';
import { formatDate } from '@angular/common';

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

  constructor(private route: ActivatedRoute, public dialog: Dialog)
  {}

  public ngOnInit() {
    this.taskId = Number(this.route.snapshot.paramMap.get('id'));
    console.log(this.taskId);
    this.taskService.getTaskById(this.taskId).subscribe({
        next: (task) => {
            this.task = task;
            console.log(task)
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
    
    ;
}

formatStartDate(date: Date | undefined): string {
  return date ? formatDate(date, 'yyyy-MM-dd HH:mm', 'en-US') : '';
}

formatEndDate(date: Date | undefined): string {
  return date ? formatDate(date, 'yyyy-MM-dd HH:mm', 'en-US') : '';
}

}
