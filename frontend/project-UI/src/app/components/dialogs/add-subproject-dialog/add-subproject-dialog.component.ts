import { Component, Inject } from '@angular/core';
import { ProjectService } from '../../../services/project.service';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ISubproject, Project } from '../../../models/project.model';
import { ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { Dialog, DialogRef } from '@angular/cdk/dialog';
import { Subproject } from '../../../models/subproject.model';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { LoadingService } from '../../../services/loading.service';
import { ISubprojectTasks } from '../../../models/task.model';




@Component({
  selector: 'app-add-subproject-dialog',
  templateUrl: './add-subproject-dialog.component.html',
  styleUrls: ['./add-subproject-dialog.component.css']
})
export class AddSubprojectDialogComponent {

  statuses: any[] = [];
  projects: Project[] = [];
  subprojectTaskList: ISubproject[] = [];
  
  projectDetails: Subproject = {
    statusId: 1,
    name: '',
    deadline: new Date(),
    description: 'subproject',
    startline: new Date(),
    parentId: 0
  };
  
  constructor(
    public dialogRef: DialogRef,
    private projectService: ProjectService,
    private router: Router,
    private route: ActivatedRoute,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private toastService: ToastrService,
    private loadingService: LoadingService
  ) {}

  ngOnInit(): void {
    this.getAllProjectStatuses();
    this.getAllProjects();
    this.getParentId();

    // this.projectService.getAllSubprojectsForProject(this.projectDetails.parentId).subscribe(subprojects => this.subprojectTaskList = subprojects)
  }

  checkTitle()
  {
    //console.log(this.projects)
    for(let sub of this.subprojectTaskList)
      {
        console.log(sub.name);
        if(sub.name.toLowerCase() == this.projectDetails.name.toLowerCase())
          return true;
      }

      return false;
  }

  checkFirstLetter()
  {
    const firstChar = this.projectDetails.name?.charAt(0);
    if(this.projectDetails.name != '' && !firstChar?.match(/[A-Za-z]/))
      return true;

    return false;
  }

  addSubProject(): void {
    console.log(this.projectDetails);
    this.loadingService.showLoader();
    this.projectService.addSubProject(this.projectDetails).subscribe(
      (response) => {
        console.log('Novi podprojekat uspešno dodat:', response);
        this.dialogRef.close(true);
        this.toastService.success("You've successfully added the subproject! :)");
      },
      (error) => {
        this.loadingService.hideLoader()
        this.dialogRef.close(false);
        this.toastService.error("Subproject with that name already exists!")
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
