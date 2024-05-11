import { Component, Inject, inject } from '@angular/core';
import { DialogRef, DIALOG_DATA } from '@angular/cdk/dialog';
import { MaterialModule } from '../../material/material.module';
import { ProjectService } from '../../services/project.service';
import { ActivatedRoute } from '@angular/router';
import { Project } from '../../models/project.model';
import { ColorPickerModule } from 'primeng/colorpicker';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-project-task-status-dialog',
  templateUrl: './add-project-task-status-dialog.component.html',
  styleUrl: './add-project-task-status-dialog.component.css',
  standalone: true,
  imports: [FormsModule, MaterialModule, ColorPickerModule]
})
export class AddProjectTaskStatusDialogComponent {
  
  color: string = "#ffffff";
  private projectService: ProjectService = inject(ProjectService);

  constructor(public dialogRef: DialogRef<string>, private route: ActivatedRoute, @Inject(DIALOG_DATA) public data: Project) 
  {}

  public saveStatus(statusName: string){

    console.log(statusName);

    this.projectService.addTaskStatusToProject(this.data.id, {projectId: 0, taskStatusName: statusName, taskColor: "#eeeeee"}).subscribe(
      {
        next: (response) => {
          this.dialogRef.close();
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
}
