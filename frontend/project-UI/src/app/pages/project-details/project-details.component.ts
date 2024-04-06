import { AfterContentChecked, AfterContentInit, AfterViewChecked, AfterViewInit, Component, ElementRef, OnInit, ViewChild, inject } from '@angular/core';
import { NgxFileDropEntry, FileSystemFileEntry, FileSystemDirectoryEntry } from 'ngx-file-drop';
import { ProjectService } from '../../services/project.service';
import { Project, ProjectStatus } from '../../models/project.model';
import { ActivatedRoute } from '@angular/router';
import { Member } from '../../models/member.model';
import { ITaskStatus } from '../../models/task.model';
import { Dialog, DialogConfig } from '@angular/cdk/dialog';
import { InviteMemberDialogComponent } from '../../components/invite-member-dialog/invite-member-dialog.component';
import { AddProjectTaskStatusDialogComponent } from '../../components/add-project-task-status-dialog/add-project-task-status-dialog.component';
import { EditProjectDialogComponent } from '../../components/edit-project-dialog/edit-project-dialog.component';
import { response } from 'express';

@Component({
  selector: 'app-project-details',
  templateUrl: './project-details.component.html',
  styleUrl: './project-details.component.css'
})
export class ProjectDetailsComponent implements OnInit {

  private projectService: ProjectService = inject(ProjectService);
  public project?: Project | undefined;
  projectId: number = 0;
  public status: ProjectStatus = {id: 0, name: ""};
  public projectStatusColor: string = "";
  public allProjectStatus: ProjectStatus[] = [];
  public members: Member[] = [];
  public taskStatus: ITaskStatus[] = [];

  constructor(private route: ActivatedRoute, public dialog: Dialog)
  {}

  public ngOnInit()
  {
    this.projectId = Number(this.route.snapshot.paramMap.get('id'));
    console.log("Projekat: ", this.route.snapshot.paramMap.get('id'));
    this.projectService.getProjectById(this.projectId).subscribe(
      {
        next: (project) => {
          this.project = project;

          this.projectService.getProjectStatus(this.projectId).subscribe(
            {
              next: (status) => {
                this.status = status;
                console.log(this.status);
                this.styleStatus();
              },
              error: (response) => {
                console.log(response);
              }
            }
          );

          this.projectService.getAllProjectStatus().subscribe(
            {
              next: (status) => {
                this.allProjectStatus = status;
              },
              error: (response) => {
                console.log(response);
              }
            }
          );

          this.projectService.getAllProjectMembers(this.projectId).subscribe(
            {
              next: (members) => {
                this.members = members;
              },
              error: (response) => {
                console.log(response);
              }
            }
          );

          this.getProjectTaskStatus();
        },
        error: (response) => {
          console.log(response);
        }
      }
    );
  }

  public getProjectTaskStatus()
  {
    this.projectService.getProjectTaskStatus(this.projectId).subscribe(
      {
        next: (taskStatuses) => {
          console.log("GET PROJECT TASK STATUS");
          this.taskStatus = taskStatuses;
        },
        error: (response) => {
          console.log(response);
        }
      }
    );
  }

  public getProject()
  {
    this.projectService.getProjectById(this.projectId).subscribe(
      {
        next: (project) => {
          this.project = project;
        },
        error: (response) => {
          console.log(response);
        }
      }
    );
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
  public changeProjectStatus(status: number)
  {
    if(this.project)
    {
      this.projectService.changeProjectStatus(this.project.id, status).subscribe(
        {
          next: () => {
            this.projectService.getProjectStatus(this.project!.id).subscribe(
              {
                next: (status) => {
                  this.status = status;
                  console.log(this.status);
                  this.styleStatus();
                },
                error: (response) => {
                  console.log(response);
                }
              }
            );
            
          },
          error: () => {
            console.log("GRESKA - change project status");
          }
        }
      );
    }
  }

  public styleStatus()
  {
    switch(this.status.id)
    {
      case 1:
        this.projectStatusColor = "lightgreen";
        break;
      case 2:
        this.projectStatusColor = "yellow";
        break;
      case 3:
        this.projectStatusColor = "lightgray";
        break;
    }

    console.log("styleStatus izvrsen");
  }

  public removeProjectTaskStatus(statusId: number)
  {
    this.projectService.removeProjectTaskStatus(this.projectId, statusId).subscribe(
    {
      next: (response) => {
        console.log(response);
        this.getProjectTaskStatus();
      },
      error: (response) => {
        console.log(response);
        this.getProjectTaskStatus();
      }
    });
  }

  openInviteDialog(): void {
    const dialogRef = this.dialog.open<string>(InviteMemberDialogComponent);

    dialogRef.closed.subscribe(result => {
      console.log('The invite dialog was closed')
    });
  }

  openStatusDialog(): void {
    const dialogRef = this.dialog.open<string>(AddProjectTaskStatusDialogComponent);

    dialogRef.closed.subscribe(result => {
      console.log('The status dialog was closed')
    });
  }

  openProjectEditDialog(): void {
    const dialogRef = this.dialog.open<string>(EditProjectDialogComponent, {data: this.project});

    dialogRef.closed.subscribe(result => {
      console.log('The edit dialog was closed');
      this.getProject();
    });
  }
}
