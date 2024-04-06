import { Component, Input, OnInit } from '@angular/core';
import { Task } from '../../models/task.model';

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

  nizovi =[this.pastDue,this.inProgress,this.onHold,this.closed];


  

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
}
