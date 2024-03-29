import { AfterContentChecked, AfterContentInit, AfterViewChecked, AfterViewInit, Component, ElementRef, OnInit, ViewChild, inject } from '@angular/core';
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
export class ProjectDetailsComponent implements OnInit, AfterViewInit, AfterViewChecked {

  private projectService: ProjectService = inject(ProjectService);
  public project?: Project | undefined;
  projectId: number = 0;
  public status: ProjectStatus = {id: 0, name: ""};
  public projectStatusColor: string = "";
  public allProjectStatus: ProjectStatus[] = [];
  public members: Member[] = [];
  public taskStatus: ITaskStatus[] = [];
/*
  @ViewChild('statusBtn') statusBtn!: ElementRef;
  @ViewChild('statusSpan') statusSpan!: ElementRef;
*/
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

          this.taskStatus = this.projectService.getProjectTaskStatus(this.projectId);
        },
        error: (response) => {
          console.log(response);
        }
      }
    );
    /*
    this.projectService.getProjectStatus(projectId).subscribe(
      {
        next: (status) => {
          this.status = status;
          console.log(this.status);
        },
        error: (response) => {
          console.log(response);
        }
      }
    );
      */
     /*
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
      */
     /*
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
      */
     /*
    this.taskStatus = this.projectService.getProjectTaskStatus(projectId);
    */
  }

  ngAfterViewInit()
  {
    this.styleStatus();
  }

  ngAfterViewChecked()
  {
    this.styleStatus();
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
/*
    this.statusSpan.nativeElement.innerHTML = this.status.name;
    this.statusBtn.nativeElement.style = 'background-color: ' + this.projectStatusColor;
*/
    console.log("styleStatus izvrsen");
  }

  openDialog(): void {
    const dialogRef = this.dialog.open<string>(InviteMemberDialogComponent);

    dialogRef.closed.subscribe(result => {
      console.log('The dialog was closed')
    });
  }
}
