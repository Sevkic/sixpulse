import { Component, Input, OnInit } from '@angular/core';
import { Task, TaskBoard } from '../../models/task.model';
import { StatusService } from '../../services/status.service';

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

  constructor(private statusService: StatusService) {}

  statusi : taskStatus[];

  pastDue = [
    {taskId:1,parentId:1,taskName:"task 1",deadline:new Date(),status:'Past due'},
    {taskId:4,parentId:2,taskName:"task 4",deadline:new Date(),status:'Past due'}
  ]
  inProgress = [
    {taskId:2,parentId:1,taskName:"task 2",deadline:new Date(),status:'In progress'}
  ]
  onHold = [
    {taskId:3,parentId:3,taskName:"task 3",deadline:new Date(),status:'On hold'}
  ]
  closed = [
    {taskId:5,parentId:2,taskName:"task 5",deadline:new Date(),status:'Closed'}
  ]
  taskovi: Task[] = [];
  medjuNiz: Task[] = [];

  currentBox!: Task;


  ngOnInit(){
    this.statusService.getAllStatuses().subscribe(nizStatusa => this.statusi = nizStatusa);
    this.statusi.forEach(s => {
      this.statusService.getTasksArrayByStatus(s.id).subscribe(niz => s.tasks = niz);
    });
  }

  getTaskArray(status:taskStatus): Task[]{
    this.statusi.forEach(s => {
      this.statusService.getTasksArrayByStatus(status.id).subscribe(niz => s.tasks = niz);
    });
    
    this.statusService.getTasksArrayByStatus(status.id).subscribe(niz => this.taskovi = niz);
    return this.taskovi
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
    //console.log(`pomeren task ${task.taskName} u listu ${status}`)
  }
}
function remove(task: Task, list: Task[]) {
  if(list.indexOf(task) != -1){
    list.splice(list.indexOf(task),1)
  }
}

