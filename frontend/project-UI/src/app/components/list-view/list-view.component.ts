import { Component } from '@angular/core';
import { Project } from '../../models/project.model';
import { Priority,Status,Type,Task } from '../../models/task.model';

@Component({
  selector: 'app-list-view',
  templateUrl: './list-view.component.html',
  styleUrl: './list-view.component.css'
})
export class ListViewComponent {

  podProjekat1 = new Project();
  podProjekat2 = new Project();

  podProjekti = [this.podProjekat1,this.podProjekat2];
  show : boolean[] = [];
  

  task1 = new Task(0,1,"task 1",Priority.high,Status.in_progress,33,Type.task,13);
  task2 = new Task(0,2,"task 2",Priority.medium,Status.on_hold,0,Type.task,15);
  task3 = new Task(0,3,"task 3",Priority.low,Status.done,100,Type.task,1);
  taskovi = [this.task1,this.task2,this.task3];

  ngOnInit(){
    for (let index = 0; index < this.podProjekti.length; index++) {
      this.show.push(false);
      
    }
  }

  divClick(index: number)
  {
    let span = document.getElementById(index.toString());
    if(span && span.innerText == ">")
    {
      span.innerText = "v";
      this.show[index] = true;
    }
    else if(span && span.innerText == "v")
    {
      span.innerText = ">";
      this.show[index] = false;
    }
    
  }
  
  
}
