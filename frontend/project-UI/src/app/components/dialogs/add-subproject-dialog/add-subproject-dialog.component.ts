import { Component, Inject } from '@angular/core';
import { ProjectService } from '../../../services/project.service';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Project } from '../../../models/project.model';
import { ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { Dialog, DialogRef } from '@angular/cdk/dialog';
import { Subproject } from '../../../models/subproject.model';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';




@Component({
  selector: 'app-add-subproject-dialog',
  templateUrl: './add-subproject-dialog.component.html',
  styleUrls: ['./add-subproject-dialog.component.css']
})
export class AddSubprojectDialogComponent {

  statuses: any[] = [];
  projects: Project[] = [];
  
  projectDetails: Subproject = {
    statusId: 1,
    name: '',
    deadline: new Date(),
    description: 'subproject',
    startline: new Date(),
    parentId: -1
  };
  
  constructor(
    public dialogRef: DialogRef,
    private projectService: ProjectService,
    private router: Router,
    private route: ActivatedRoute,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) {}

  ngOnInit(): void {
    this.getAllProjectStatuses();
    this.getAllProjects();
    this.getParentId();
  }

  addSubProject(): void {
    console.log(this.projectDetails);
    this.projectService.addSubProject(this.projectDetails).subscribe(
      (response) => {
        console.log('Novi podprojekat uspešno dodat:', response);
        this.dialogRef.close(true);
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

  getParentId(): void
  {
    const currentUrl = this.router.url;

    if (currentUrl) {
        const segments = currentUrl.split('/');
        const parentIdSegment = segments.pop();
        
        if (parentIdSegment) {
            const parentId = parseInt(parentIdSegment, 10); 
            console.log('parentId:', parentId);
            
            this.projectDetails.parentId = parentId;
        }
    } 
  }

  emptyInput()
  {
    return this.projectDetails.name.trim() == '';
  }
}
