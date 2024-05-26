import { Component, Inject, OnInit, inject } from '@angular/core';
import { ProjectService } from '../../services/project.service';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { ActivatedRoute } from '@angular/router';
import { MaterialModule } from '../../material/material.module';
import { Project, ProjectEdit } from '../../models/project.model';
import { FormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { LoadingService } from '../../services/loading.service';
import { CommonModule, formatDate } from '@angular/common';

@Component({
  selector: 'app-edit-project-dialog',
  templateUrl: './edit-project-dialog.component.html',
  styleUrl: './edit-project-dialog.component.css',
  standalone: true,
  imports: [MaterialModule, FormsModule,CommonModule]
})
export class EditProjectDialogComponent implements OnInit {

  public project: ProjectEdit = {
    name: "",
    description: "",
    startline: new Date(),
    deadline: new Date(),
    parentId: 0,
  };
  public projectId: number = 0;

  private projectService: ProjectService = inject(ProjectService);

  constructor(public dialogRef: DialogRef, @Inject(DIALOG_DATA) public data: Project, private loadingService: LoadingService) 
  {}

  ngOnInit(): void {
    this.project.name = this.data.name;
    this.project.description = this.data.description;
    this.project.startline = this.data.startline;
    this.project.deadline = this.data.deadline;
    this.projectId = this.data.id;
  }

  public checkTitle()
  {
    if(this.project.name?.trim() == '')
      return true;

    return false;
  }

  public checkDate()
  {
    if(new Date(this.project.startline) > new Date(this.project.deadline))
      return true;

    return false;
  }

  public editProject()
  {
    if(this.project?.name.trim() != "")
    {
      this.projectService.editProject(this.projectId, this.project!).subscribe(
        {
          next: (response) => {
            this.loadingService.showLoader();
            this.dialogRef.close({result: true});
            //toast
          },
          error: (response) => {
            console.log(response);
          }
        }
      );
    }
  }
  
  formatSpecifiedDate(date: Date | undefined): string {
    return date ? formatDate(date, 'yyyy-MM-dd', 'en-US') : '';
  }

  changeStart(date: string)
  {
    console.log(date);
    this.project.startline = new Date(date);
    console.log(this.project.startline);
  }

  changeEnd(date: string)
  {
    console.log(date);
    this.project.deadline = new Date(date);
    console.log(this.project.deadline);
  }

  checkFirstLetter()
  {
    const firstChar = this.project.name?.charAt(0);
    if(this.project.name != '' && !firstChar?.match(/[A-Za-z]/))
      return true;

    return false;
  }
}
