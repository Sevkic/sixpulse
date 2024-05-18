import { AfterContentChecked, AfterContentInit, AfterViewChecked, AfterViewInit, Component, ElementRef, OnInit, ViewChild, inject } from '@angular/core';
import { NgxFileDropEntry, FileSystemFileEntry, FileSystemDirectoryEntry } from 'ngx-file-drop';
import { ProjectService } from '../../services/project.service';
import { Project, ProjectStatus } from '../../models/project.model';
import { ActivatedRoute } from '@angular/router';
import { Member } from '../../models/member.model';
import { Attachment, IProjectTaskStatus, ITaskStatus, ITaskStatusFull } from '../../models/task.model';
import { Dialog, DialogConfig } from '@angular/cdk/dialog';
import { InviteMemberDialogComponent } from '../../components/invite-member-dialog/invite-member-dialog.component';
import { AddProjectTaskStatusDialogComponent } from '../../components/add-project-task-status-dialog/add-project-task-status-dialog.component';
import { EditProjectDialogComponent } from '../../components/edit-project-dialog/edit-project-dialog.component';
import { response } from 'express';
import { ToastrService } from 'ngx-toastr';
import { UserService } from '../../services/user.service';
import { MatDialog } from '@angular/material/dialog';
import { LoadingService } from '../../services/loading.service';
import { formatDate } from '@angular/common';
import { Sort } from '@angular/material/sort';
import { EditProjectTaskStatusDialogComponent } from '../../components/dialogs/edit-project-task-status-dialog/edit-project-task-status-dialog.component';
import { ConfirmDeleteDialogComponent } from '../../components/dialogs/confirm-delete-dialog/confirm-delete-dialog.component';
import { AuthService } from '../../services/auth.service';
import { GlobalRole, ProjectRole } from '../../models/enums';

@Component({
  selector: 'app-project-details',
  templateUrl: './project-details.component.html',
  styleUrl: './project-details.component.css'
})
export class ProjectDetailsComponent implements OnInit {

  private projectService: ProjectService = inject(ProjectService);
  private userService: UserService = inject(UserService);
  public project?: Project | undefined;
  projectId: number = 0;
  public status: ProjectStatus = {id: 0, name: ""};
  public projectStatusColor: string = "";
  public allProjectStatus: ProjectStatus[] = [];
  public members: Member[] = [];
  public taskStatus: ITaskStatusFull[] = [];
  public attachments : Attachment[] = [];
  sortedData: Member[] = [];

  userProjectRole: ProjectRole = ProjectRole.UNDEFINED;
  roleEnum = ProjectRole;

  constructor(private route: ActivatedRoute,
    public matDialog: MatDialog,
    public dialog: Dialog,
    private toastr: ToastrService,
    private loadingService: LoadingService,
    protected authService: AuthService)
  {}

  public ngOnInit()
  {
    this.loadingService.showLoader();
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
                this.sortedData = this.members.slice();
                this.loadingService.hideLoader();
              },
              error: (response) => {
                console.log(response);
              }
            }
          );

          this.getProjectTaskStatus();

          this.projectService.getAllFilesForProject(this.projectId).subscribe(
            {
              next: (files) => {
                this.attachments = files;
              },
              error: (response) => {
                console.log(response);
              }
            }
          );

          this.authService.getProjectRole(this.projectId).subscribe(
            {
              next: (response) => {
                this.userProjectRole = response;
                console.log("PROJECT COMPONENT USER PROJECT ROLE: ", this.userProjectRole);
              }
            });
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
          this.loadingService.hideLoader();
        },
        error: (response) => {
          console.log(response);
        }
      }
    );
  }

  /* DRAG AND DROP */
  public dropped_files: NgxFileDropEntry[] = [];

  public dropped(dropped_files: NgxFileDropEntry[])
  {
    for (const droppedFile of dropped_files)
    {
      if (droppedFile.fileEntry.isFile)
      {
        const fileEntry = droppedFile.fileEntry as FileSystemFileEntry;
        fileEntry.file((file: File) =>
        {
          console.log(droppedFile.relativePath, file);
          this.dropped_files.push(droppedFile);
          this.uploadFile(file)
        });
      }
      else
      {
        const fileEntry = droppedFile.fileEntry as FileSystemDirectoryEntry;
        console.log(droppedFile.relativePath, fileEntry);
      }
    }
  }

  uploadFile(file : File)
  {
    this.projectService.uploadProjectFile(this.projectId, file).subscribe(
    {
      next: (response) => {
        this.projectService.getAllFilesForProject(this.projectId).subscribe(
          {
            next: (files) => {
              this.attachments = files;
            },
            error: (response) => {
              console.log(response);
            }
          }
        );

        this.toastr.success('File succesfully uploaded!');
      },
      error: (response) => {
        console.error('File was not uploaded!', response);
        this.toastr.error('File was not uploaded!');
      }
    });
  }

  public fileOver(event: Event)
  {
    console.log(event);
  }

  public fileLeave(event: Event)
  {
    console.log(event);
  }

  public removeFile(attachmentId : number)
  {
    let item = this.attachments.find(a => a.attachmentId == attachmentId);

    const dialogRef = this.matDialog.open(ConfirmDeleteDialogComponent, {
      data: {
        header: "Delete attachment",
        content: "Permanently delete attachment '"
        + item?.url.substring(item.url.lastIndexOf('\\') + 1) +
        "'? This action cannot be undone." }
    });

    dialogRef.afterClosed().subscribe(confirm => {
      console.log(confirm);
      if(confirm)
      {
        console.log(attachmentId)
        this.projectService.deleteAttachment(attachmentId).subscribe(
        {
          next: (response) => {
            this.toastr.success('File succesfully deleted!');
            this.projectService.getAllFilesForProject(this.projectId).subscribe(
              {
                next: (files) => {
                  this.attachments = files;
                },
                error: (response) => {
                  console.log(response);
                }
              }
            );
          },
          error: (response) => {
            console.log(response);
            this.toastr.error('File was not deleted!');
          }
        });
      }
    });
  }

  openFileInNewTab(id: number) {
    const newTab = window.open(`https://localhost:44365/api/Attachment/${id}`, '_blank');
    if (newTab) {
      newTab.focus();
    } else {
      alert('Pop-up blockers might prevent opening the file in a new tab.');
    }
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
                  this.toastr.success("You've successfully updated project status!");
                },
                error: (response) => {
                  console.log(response);
                }
              }
            );

          },
          error: () => {
            console.log("GRESKA - change project status");
            this.toastr.error('Something went wrong! We were unable to update project status!');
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
    const dialogRef = this.matDialog.open(ConfirmDeleteDialogComponent, {
      data: {
        header: "Delete task status",
        content: "Permanently delete task status '"
        + this.taskStatus.find(t => t.projectTaskStatusId == statusId)?.name +
        "'? This action cannot be undone." }
    });

    dialogRef.afterClosed().subscribe(confirm => {
      console.log(confirm);
      if(confirm)
      {
        this.projectService.removeProjectTaskStatus(this.projectId, statusId).subscribe(
        {
          next: (response) => {
            console.log(response);
            this.getProjectTaskStatus();
            this.toastr.success("You've successfully removed task status! :)");
          },
          error: (response) => {
            console.log(response);
            this.toastr.error('Something went wrong! We were unable to remove task status. :(');
          }
        });
      }
    })
  }

  openInviteDialog(): void
  {
    let possible_members: Member[] = [];

    if (this.project !== undefined)
    {
      this.userService.getAllUsers().subscribe(
      {
        next: (response) => {
          possible_members = response;

          //dobijanje svih mogucih usera koji koji se vec ne nalaze na projektu
          possible_members = possible_members.filter(member => {
            return this.members.findIndex(existing_member => existing_member.userId === member.userId) === -1;
          });

          const dialogRef = this.matDialog.open(InviteMemberDialogComponent, {
            data: { members: possible_members, projectId : this.projectId }
          });

          dialogRef.afterClosed().subscribe(newMembers => {
            console.log(newMembers);
            if(newMembers)
            {
              newMembers.forEach((newMember: { id: number; projectRole: number; }, index: number) =>
              {
                this.projectService.AddProjectMember(this.projectId, newMember.id, newMember.projectRole).subscribe({
                  next: (response: any) => {
                    console.log("Member ", index, ": ", newMember);

                    if(index == newMembers.length - 1)
                    {
                      this.toastr.success("You've successfully added member(s) to the project! :)");
                      console.log("KRAJ NIZA NEW MEMBERES");

                      this.projectService.getAllProjectMembers(this.projectId).subscribe(
                        {
                          next: (members) => {
                            this.members = members;
                            this.sortedData = this.members.slice();
                            this.loadingService.hideLoader();
                          },
                          error: (response) => {
                            console.log(response);
                          }
                        }
                      );
                    }
                  },
                  error: (error) => {
                    this.toastr.error('Something went wrong! We were unable to add member(s) to the project. :(');
                    console.error('Error occurred while adding user to project:', error);
                  }
                });
              })
            }
            else
            {
              console.log("NO NEW MEMBERS");
            }
          });
        },
        error: (err) =>
        {
          console.error('Error occurred while fetching all members for project id:', err);
        }
      });
    }
  }

  openStatusDialog(): void {
    const dialogRef = this.dialog.open<string>(AddProjectTaskStatusDialogComponent, {data: this.project});

    dialogRef.closed.subscribe(result => {
      console.log('The status dialog was closed');
      this.getProjectTaskStatus();
    });
  }

  openProjectEditDialog(): void {
    const dialogRef = this.dialog.open<string>(EditProjectDialogComponent, {data: this.project});

    dialogRef.closed.subscribe(result => {
      if(result != undefined)
      {
        this.getProject();
        this.toastr.success("You've successfully edited the project! :)");
      }
      console.log('The edit dialog was closed');
    });
  }

  formatSpecifiedDate(date: Date | undefined): string {
    return date ? formatDate(date, 'yyyy-MM-dd', 'en-US') : '';
  }

  sortData(sort: Sort) {
    this.sortedData = this.members.slice();

    if (!sort.active || sort.direction === '') {
      return;
    }

    this.sortedData.sort((a, b) => {
      const isAsc = sort.direction === 'asc';
      switch (sort.active) {
        case 'name':
          return compare((a.firstName + a.lastName), (b.firstName + b.lastName), isAsc);
        case 'role':
          return compare(a.roleName, b.roleName, isAsc);
        default:
          return 0;
      }
    });
  }

  public editProjectTaskStatus(statusId: number)
  {
    console.log(this.taskStatus.find(t => t.projectTaskStatusId == statusId));
    const dialogRef = this.matDialog.open(EditProjectTaskStatusDialogComponent, {data: this.taskStatus.find(t => t.projectTaskStatusId == statusId)});

    dialogRef.afterClosed().subscribe(result => {
      if(result != undefined)
      {
        this.toastr.success("You've successfully edited project task status :)");
        const swap  = this.taskStatus.find(t => t.projectTaskStatusId == result.projectTaskStatusId);
        if (swap) {
          const index = this.taskStatus.indexOf(swap);
          this.taskStatus[index] = result;
        }
      }
      console.log('The edit dialog was closed');
    });
  }
}

function compare(a: number | string | Date, b: number | string | Date, isAsc: boolean) {
  return (a < b ? -1 : 1) * (isAsc ? 1 : -1);
}
