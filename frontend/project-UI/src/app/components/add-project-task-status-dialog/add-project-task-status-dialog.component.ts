import { Component, Inject, inject } from '@angular/core';
import { DialogRef, DIALOG_DATA } from '@angular/cdk/dialog';
import { MaterialModule } from '../../material/material.module';
import { ProjectService } from '../../services/project.service';
import { ActivatedRoute } from '@angular/router';
import { Project } from '../../models/project.model';
import { ColorPickerModule } from 'primeng/colorpicker';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-project-task-status-dialog',
  templateUrl: './add-project-task-status-dialog.component.html',
  styleUrl: './add-project-task-status-dialog.component.css',
  standalone: true,
  imports: [FormsModule, MaterialModule, ColorPickerModule, CommonModule]
})
export class AddProjectTaskStatusDialogComponent {
  
  color: string = "#ffffff";
  name: string = "";
  private projectService: ProjectService = inject(ProjectService);

  constructor(public dialogRef: DialogRef, private route: ActivatedRoute, @Inject(DIALOG_DATA) public data: Project) 
  {}

  public saveStatus(){
    this.projectService.addTaskStatusToProject(this.data.id, {projectId: 0, taskStatusName: this.name, taskColor:  this.color}).subscribe(
      {
        next: (response) => {
          this.dialogRef.close({result: true});
          this.projectService.notifyAboutNewTaskStatus(this.data.id);
          //dodaj toast
        },
        error: (response) => {
          console.log(response);
        }
      }
    );
  }

  public pickColor(color: string)
  {
    this.color = color;
  }

  checkName():boolean
  {
    if(this.name.trim() == '')
      return false;

    return true;
  }

  checkFirstLetter()
  {
    const firstChar = this.name.charAt(0);
    if(this.name != '' && !firstChar?.match(/[A-Za-z]/))
      return false;

    return true;
  }
}
