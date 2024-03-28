import { Component, OnInit } from '@angular/core';
import { Project } from '../../models/project.model';
import { ProjectService } from '../../services/project.service';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css'
})
export class ProjectsComponent implements OnInit {
  
  projekti: Project[] = [];

  constructor(private projectService: ProjectService){}

  ngOnInit(): void {
    this.projectService.getAllProjects().subscribe(data => this.projekti = data);
    this.popuniNizove();
    console.log(this.projekti.length);
    
    
  }

  statusi = ["Active","On hold","Closed"];
  prikaz =[false,false,false];

  active: Project[] = [];
  onHold: Project[] = [];
  closed: Project[] = [];

  show(id:number)
  {
    this.prikaz[id] = !this.prikaz[id];
    console.log(this.projekti.length);
    this.popuniNizove();
  }

  popuniNizove(){
    for (let i = 0; i < this.projekti.length; i++) {
      if(this.projekti[i].status ==="ACTIVE" && !(this.active.includes(this.projekti[i])))
      {
        this.active.push(this.projekti[i]);
      }
      else if(this.projekti[i].status ==="ON HOLD" && !(this.onHold.includes(this.projekti[i])))
      {
        this.onHold.push(this.projekti[i]);
      }
      else if(this.projekti[i].status ==="CLOSED" && !(this.closed.includes(this.projekti[i])))
      {
        this.closed.push(this.projekti[i]);
      }
      
    }
  }



}
