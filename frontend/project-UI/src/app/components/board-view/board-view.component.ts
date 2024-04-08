import { Component, Input, OnInit } from '@angular/core';
import { TaskBoard } from '../../models/task.model';

@Component({
  selector: 'app-board-view',
  templateUrl: './board-view.component.html',
  styleUrl: './board-view.component.css'
})
export class BoardViewComponent implements OnInit{

  statusi = ['Past due', 'In progress', 'On hold', 'Closed'];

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
  medjuNiz: TaskBoard[] = [];

  currentBox!: TaskBoard;


  ngOnInit(){
    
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

  move(task: TaskBoard,status: string) {
    this.medjuNiz.push(task);
    remove(task,this.pastDue);
    remove(task,this.inProgress);
    remove(task,this.onHold);
    remove(task,this.closed);
    task.status=status;
    switch (status) {
      case "Past due":
        this.pastDue.push(task);
        break;
      case "In progress":
        this.inProgress.push(task);
        break;
      case "On hold":
        this.onHold.push(task);
        break;
      case "Closed":
        this.closed.push(task);
        break;

      default:
        break;
    }
    console.log(`pomeren task ${task.taskName} u listu ${status}`)
  }
}
function remove(task: TaskBoard, list: { taskId: number; parentId: number; taskName: string; deadline: Date; status: string; }[]) {
  if(list.indexOf(task) != -1){
    list.splice(list.indexOf(task),1)
  }
}

