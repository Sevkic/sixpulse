import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Project } from '../../models/project.model';

@Component({
  selector: 'app-project',
  templateUrl: './project.component.html',
  styleUrl: './project.component.css'
})
export class ProjectComponent {

  project?: Project | undefined;

  constructor(private route: ActivatedRoute){
    //dovuci projekat iz baze
    this.project = new Project();
  }

  ngOnInit(){
    console.log("Projekat: ", this.route.snapshot.paramMap.get('id'));
  }
}
