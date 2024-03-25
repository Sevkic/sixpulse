import { Component } from '@angular/core';
import { NgxFileDropEntry, FileSystemFileEntry, FileSystemDirectoryEntry } from 'ngx-file-drop';
import { ProjectService } from '../../services/project.service';
import { Project, ProjectStatus } from '../../models/project.model';
import { ActivatedRoute } from '@angular/router';
import { Member } from '../../models/member.model';
import { ITaskStatus } from '../../models/task.model';
import { Dialog } from '@angular/cdk/dialog';
import { InviteMemberDialogComponent } from '../../components/invite-member-dialog/invite-member-dialog.component';

@Component({
  selector: 'app-project-details',
  templateUrl: './project-details.component.html',
  styleUrl: './project-details.component.css'
})
export class ProjectDetailsComponent {

  public project: Project = new Project();
  public status: ProjectStatus = {id: 0, name: ""};
  public members: Member[] = [];
  public taskStatus: ITaskStatus[];

  constructor(private projectService: ProjectService, private route: ActivatedRoute, public dialog: Dialog)
  {
    let projectId = Number(this.route.snapshot.paramMap.get('id'));
    console.log("Projekat: ", this.route.snapshot.paramMap.get('id'));
    this.projectService.getProjectById(projectId).subscribe(
      {
        next: (project) => {
          this.project = project;
        },
        error: (response) => {
          console.log(response);
        }
      }
    );

    projectService.getProjectStatus(projectId).subscribe(
      {
        next: (status) => {
          this.status = status;
        },
        error: (response) => {
          console.log(response);
        }
      }
    );

    this.projectService.getAllProjectMembers(projectId).subscribe(
      {
        next: (members) => {
          this.members = members;
        },
        error: (response) => {
          console.log(response);
        }
      }
    );

    this.taskStatus = this.projectService.getProjectTaskStatus(projectId);
  }

  /* DRAG AND DROP */
  public files: NgxFileDropEntry[] = [];

  public dropped(files: NgxFileDropEntry[]) 
  {
    for (const droppedFile of files) 
    {
      if (droppedFile.fileEntry.isFile) 
      {
        const fileEntry = droppedFile.fileEntry as FileSystemFileEntry;
        fileEntry.file((file: File) => 
        {
          console.log(droppedFile.relativePath, file);
          this.files.push(droppedFile);
        });
      } 
      else 
      {
        const fileEntry = droppedFile.fileEntry as FileSystemDirectoryEntry;
        console.log(droppedFile.relativePath, fileEntry);
      }
    }
  }

  public fileOver(event: Event)
  {
    console.log(event);
  }

  public fileLeave(event: Event)
  {
    console.log(event);
  }

  public removeFile(file: NgxFileDropEntry)
  {
    let index = this.files.indexOf(file);
    this.files.splice(index, 1);
  }

  relativePaths() : string[]
  {
    let fileArray = [];

    for(let file of this.files)
    {
      fileArray.push(file.relativePath);
    }

    return fileArray;
  }

  /* Project status change*/
  public projectStatusColor: string = "lightgreen";
  public changeProjectStatus(status: number)
  {
    //this.project = this.projectService.changeProjectStatus(this.project.id, status);

    switch(status)
    {
      case 1:
        this.projectStatusColor = "lightgreen";
        break;
      case 2:
        this.projectStatusColor = "yellow";
        break;
      case 3:
        this.projectStatusColor = "lightblue";
        break;
      case 4:
        this.projectStatusColor = "lightgray";
        break;
    }
  }

  openDialog(): void {
    const dialogRef = this.dialog.open<string>(InviteMemberDialogComponent);

    dialogRef.closed.subscribe(result => {
      console.log('The dialog was closed')
    });
  }
}
