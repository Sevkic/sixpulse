import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Project } from '../../models/project.model';
import { ProjectService } from '../../services/project.service';

@Component({
  selector: 'app-project',
  templateUrl: './project.component.html',
  styleUrl: './project.component.css'
})
export class ProjectComponent {
  projectService: ProjectService = inject(ProjectService);
  project?: Project | undefined;
  projectId: number = 0;

  constructor(private route: ActivatedRoute){
  }

  ngOnInit(){
    this.projectId = Number(this.route.snapshot.paramMap.get('id'));
    console.log("Projekat: ", this.route.snapshot.paramMap.get('id'));
    //dovuci projekat iz baze
    this.project = this.projectService.getProjectById(this.projectId);
  }
}
