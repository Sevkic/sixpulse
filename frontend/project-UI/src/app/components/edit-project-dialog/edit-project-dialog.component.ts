import { Component, Inject, Input, OnInit, Output, inject } from '@angular/core';
import { ProjectService } from '../../services/project.service';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { ActivatedRoute } from '@angular/router';
import { MaterialModule } from '../../material/material.module';
import { Project, ProjectEdit } from '../../models/project.model';
import { FormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-edit-project-dialog',
  templateUrl: './edit-project-dialog.component.html',
  styleUrl: './edit-project-dialog.component.css',
  standalone: true,
  imports: [MaterialModule, FormsModule]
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

  constructor(public dialogRef: DialogRef, @Inject(DIALOG_DATA) public data: Project) 
  {}

  ngOnInit(): void {
    this.project.name = this.data.name;
    this.project.description = this.data.description;
    this.project.startline = this.data.startline;
    this.project.deadline = this.data.deadline;
    this.projectId =this.data.id;

    console.log(this.data.startline);
  }

  public editProject()
  {
    if(this.project?.name.trim() != "")
    {
      this.projectService.editProject(this.projectId, this.project!).subscribe(
        {
          next: (response) => {
            this.dialogRef.close();
            //toast
          },
          error: (response) => {
            console.log(response);
          }
        }
      );
    }
  }
}
