import { Component, OnInit } from '@angular/core';
import { Project } from '../../models/project.model';
import { ProjectService } from '../../services/project.service';

export interface SortingInterface{
  column: string;
  order: 'asc' | 'desc';
}

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css'
})
export class ProjectsComponent implements OnInit {
  
  sorting: SortingInterface={
    column: 'title',
    order: 'asc'
  }

  projekti: Project[] = [];
  projektiPom: Project[] = this.projekti;

  constructor(private projectService: ProjectService){}

  ngOnInit(): void {
    this.fetchData();    
  }

  fetchData(){
    this.projectService.getAllProjects().subscribe(data => {
      this.projekti = data
      this.projektiPom = data
      this.popuniNizove();
    });
  }

  sortTable(col: string){
    switch (col) {
      case 'title':
        if(this.sorting.order==='asc')
          {
            this.projekti.sort((a,b)=>a.name < b.name ? 1 : -1);
            this.sorting ={
              column: col,
              order: 'desc',
            };
          }
        else
          {
            this.projekti.reverse();
            this.sorting ={
              column: col,
              order: 'asc',
            };
          }
        break;
      case 'started':
        if(this.sorting.order==='asc')
          {
            this.projekti.sort((a,b)=>a.startline < b.startline ? 1 : -1);
            this.sorting ={
              column: col,
              order: 'desc',
            };
          }
        else
          {
            this.projekti.reverse();
            this.sorting ={
              column: col,
              order: 'asc',
            };
          }
        break;
      case 'deadline':
        if(this.sorting.order==='asc')
          {
            this.projekti.sort((a,b)=>a.deadline < b.deadline ? 1 : -1);
            this.sorting ={
              column: col,
              order: 'desc',
            };
          }
        else
          {
            this.projekti.reverse();
            this.sorting ={
              column: col,
              order: 'asc',
            };
          }
        break;
    
      default:
        break;
    }
  }

  statusi = ["Active","On hold","Closed"];
  prikaz =[false,false,false];

  active: Project[] = [];
  onHold: Project[] = [];
  closed: Project[] = [];

  show(id:number)
  {
    this.prikaz[id] = !this.prikaz[id];
  }

  isDesc(str: string) : boolean{
    return this.sorting.column === str && this.sorting.order === 'desc';
  }
  isAsc(str: string) : boolean{
    return this.sorting.column === str && this.sorting.order === 'asc';
  }

  popuniNizove(){
    this.active = [];
    this.onHold = [];
    this.closed = [];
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



  filter(event: any){
    let projekti2: Project[] = [];

    this.projektiPom.forEach(element => {
      var pom = element.name.replaceAll(" ","")
      var input = event.target.value.replaceAll(" ","")
      
      if(pom.toLowerCase().includes(input.toLowerCase()))
        projekti2.push(element)
      if(input === "")
        this.projekti = this.projektiPom;
      else{
        this.projekti = projekti2; 
      }
      this.popuniNizove();
    });
  }

}
