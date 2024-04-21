import { Component, Input, OnInit } from '@angular/core';
import { Task, TaskBoard } from '../../models/task.model';
import { StatusService } from '../../services/status.service';
import { TaskService } from '../../services/task.service';

export interface taskStatus{
  id: number,
  name: string,
  tasks: Task[]
}

@Component({
  selector: 'app-board-view',
  templateUrl: './board-view.component.html',
  styleUrl: './board-view.component.css'
})
export class BoardViewComponent implements OnInit{

  constructor(private statusService: StatusService,
              private taskService: TaskService) {}

  statusi : taskStatus[];

  medjuNiz: Task[] = [];

  currentBox!: Task;


  ngOnInit(){
    this.statusService.getAllStatuses().subscribe(nizStatusa => {this.statusi = nizStatusa
      this.statusi.forEach(s => {
        this.statusService.getTasksArrayByStatus(s.id).subscribe(niz => s.tasks = niz);
      });
    });
    
  }

  getClass(task: Task): string
  {
    return "c"+task.priority;
  }

  onDragStart() : void{
    console.log("drag start");
  }

  onDragMove(event: PointerEvent) : void{
    console.log(`drag move ${Math.round(event.clientX)} ${Math.round(event.clientY)} `);
  }

  onDragEnd() : void{
    console.log("drag end");
  }

  move(task: Task,status: taskStatus) {
    this.medjuNiz.push(task);
    this.statusi.forEach(s => {
      remove(task,s.tasks)
    });
    status.tasks.push(task);
    this.changeStatus(task.taskId,status.id);
    //console.log(`pomeren task ${task.taskName} u listu ${status}`)
  }

  changeStatus(taskId: number, newStatusId: number)
  {
    this.taskService.setTaskStatus(taskId,newStatusId).subscribe();
  }

}
function remove(task: Task, list: Task[]) {
  if(list.indexOf(task) != -1){
    list.splice(list.indexOf(task),1)
  }
}

