import { Component, Inject, inject } from '@angular/core';
import { DialogRef, DIALOG_DATA } from '@angular/cdk/dialog';
import { MaterialModule } from '../../material/material.module';
import { ProjectService } from '../../services/project.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-add-project-task-status-dialog',
  templateUrl: './add-project-task-status-dialog.component.html',
  styleUrl: './add-project-task-status-dialog.component.css',
  standalone: true,
  imports: [MaterialModule]
})
export class AddProjectTaskStatusDialogComponent {
  
  private projectService: ProjectService = inject(ProjectService);

  constructor(public dialogRef: DialogRef<string>, private route: ActivatedRoute) 
  {}

  public saveStatus(statusName: String){

    console.log(statusName);
    let projectId = Number(this.route.snapshot.paramMap.get('id')); //potencijalno ne radi?
    /*
    this.projectService.addTaskStatus(statusName).subscribe(
      {
        next: (taskStatusId) => {
          this.projectService.addTaskStatusToProject(projectId, taskStatusId).subscribe(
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
        },
        error: (response) => {
          console.log(response);
        }
      }
    );
    */

  }
}
