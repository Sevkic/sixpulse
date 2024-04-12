import { Component, OnInit } from '@angular/core';
import { Project } from '../../models/project.model';
import { ProjectService } from '../../services/project.service';
import { AccordionModule } from 'primeng/accordion';
import { TableModule } from 'primeng/table';


interface Status{
  id : number,
  name : string
}

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css'
})
export class ProjectsComponent implements OnInit {
  

  projects: Project[] = [];
  statuses : Status[] = []

  constructor(private projectService: ProjectService){}

  ngOnInit(): void {

    this.projectService.getAllProjects().subscribe(
      {
        next: (projects) => {
          this.projects = projects;
        },
        error: (response) => {
          console.log(response);
        }
      }
    );

    this.projectService.getAllProjectStatuses().subscribe(
      {
        next: (statuses) => {
          this.statuses = statuses;
        },
        error: (response) => {
          console.log(response);
        }
      }
    );

  }

  getStatusProjectsCount(status: string): number {
    const normalizedStatus = status.toLowerCase();
    switch (normalizedStatus) {
        case 'active':
            return this.projects.filter(project => project.status.toUpperCase() === 'ACTIVE').length;
        case 'on hold':
            return this.projects.filter(project => project.status.toUpperCase() === 'ON HOLD').length;
        case 'closed':
            return this.projects.filter(project => project.status.toUpperCase() === 'CLOSED').length;
        default:
            return 0;
    }
}


  getProjectsByStatus(status: string): any[] {
    return this.projects.filter(project => project.status === status);
  }
  
}
