import { Component } from '@angular/core';
import { TaskService } from '../../services/task.service';
import { ActivatedRoute, Router } from '@angular/router';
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
  subprojects: [1, 2, 3, 4];

  constructor(
    private taskService: TaskService, 
    private projectService: ProjectService, 
    private route: ActivatedRoute,
    private router : Router) {
  }

  filterName : string = "";

  ngOnInit() {
    this.projectId = this.route.snapshot.params['id'];
    this.getProjectInfo();
    this.getTasks();
    this.subprojects = [1, 2, 3, 4];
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

  viewTask(id : any){
    this.router.navigate(['home/tasks/task/' + id + '/details'])
  }

  projectView(id : any){
    this.router.navigate(['projects/project/' + id + '/details'])
  }

  getFilteredTasks(){
    return this.tasks.filter(task => task.name.toLowerCase().includes(this.filterName.toLowerCase()));
  }

  showHide(data: HTMLTableRowElement){
    if(data.style.display == 'none')
      data.style.display = ''
    else
      data.style.display = 'none'
  }

}
