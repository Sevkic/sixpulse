import { Component } from '@angular/core';
import { Project } from '../../models/project.model';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css'
})
export class ProjectsComponent {

  statusi = ["Active","On hold","Closed"];
  prikaz =[false,false,false];


  p1 = new Project();
  p2 = new Project();
  p3 = new Project();
  p4 = new Project();

  active = [this.p1,this.p2];
  onHold = [this.p3];
  closed = [this.p4];

  show(id:number)
  {
    this.prikaz[id] = !this.prikaz[id];
  }



}
