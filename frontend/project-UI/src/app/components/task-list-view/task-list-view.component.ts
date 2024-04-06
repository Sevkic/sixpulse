import { Component } from '@angular/core';
import { TaskService } from '../../services/task.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-task-list-view',
  templateUrl: './task-list-view.component.html',
  styleUrl: './task-list-view.component.css'
})
export class TaskListViewComponent {

  tasks: any[] = [];
  projectId: number;

  constructor(private taskService: TaskService, private route: ActivatedRoute) {

  }

  ngOnInit() {
    this.projectId = this.route.snapshot.params['id'];
    this.getTasks();
  }

  getTasks() {
    this.taskService.getProjectTasks(this.projectId).subscribe(res => this.tasks = res);
  }
}
