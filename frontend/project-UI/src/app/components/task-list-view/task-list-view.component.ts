import { Component } from '@angular/core';
import { TaskService } from '../../services/task.service';
import { ActivatedRoute } from '@angular/router';
import { TaskDto } from '../../models/task.model';
import { ProjectService } from '../../services/project.service';
import { Project } from '../../models/project.model';

@Component({
  selector: 'app-task-list-view',
  templateUrl: './task-list-view.component.html',
  styleUrl: './task-list-view.component.css'
})
export class TaskListViewComponent {

  tasks: TaskDto[] = [];
  taskDueDate: number[] = [];
  projectId: number;
  project: Project;

  constructor(private taskService: TaskService, private projectService: ProjectService, private route: ActivatedRoute) {

  }

  ngOnInit() {
    this.projectId = this.route.snapshot.params['id'];
    this.getProjectInfo();
    this.getTasks();
  }

  getTasks() {
    this.taskService.getProjectTasks(this.projectId).subscribe(res => this.tasks = res);
  }

  getProjectInfo() {
    this.projectService.getProjectById(this.projectId).subscribe(res => {
      if (res) {
        this.project = res;
      }
    });
  }

}
