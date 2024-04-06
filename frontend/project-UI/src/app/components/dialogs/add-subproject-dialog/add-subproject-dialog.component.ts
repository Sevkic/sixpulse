import { Component, Inject } from '@angular/core';
import { ProjectService } from '../../../services/project.service';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Project } from '../../../models/project.model';
import { ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { Dialog } from '@angular/cdk/dialog';
import { Subproject } from '../../../models/subproject.model';


@Component({
  selector: 'app-add-subproject-dialog',
  templateUrl: './add-subproject-dialog.component.html',
  styleUrls: ['./add-subproject-dialog.component.css']
})
export class AddSubprojectDialogComponent {

  statuses: any[] = [];
  projects: Project[] = [];
  
  projectDetails: Subproject = {
    statusId: 0,
    name: '',
    deadline: new Date(),
    description: '',
    startline: new Date(),
    parentId: -1
  };
  
  constructor(
    public dialogRef: Dialog,
    private projectService: ProjectService,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) {}

  ngOnInit(): void {
    this.getAllProjectStatuses();
    this.getAllProjects();
  }

  addSubProject(): void {
    this.projectService.addSubProject(this.projectDetails).subscribe(
      (response) => {
        console.log('Novi podprojekat uspešno dodat:', response);
        this.dialogRef.afterAllClosed;
      },
      (error) => {
        console.error('Greška prilikom dodavanja podprojekta:', error);
      }
    );
  }
  
  getAllProjectStatuses(): void{
    this.projectService.getAllProjectStatus().subscribe(statuses => this.statuses = statuses)
  }

  getAllProjects(): void
  {
    this.projectService.getAllProjects().subscribe(projects => this.projects = projects);
  }

}
