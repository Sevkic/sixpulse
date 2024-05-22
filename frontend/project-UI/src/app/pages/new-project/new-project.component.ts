import { Component, OnInit } from '@angular/core';
import { IAddProject, NewProjectReturn, Project } from '../../models/project.model';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ProjectService } from '../../services/project.service';
import { NgxFileDropEntry } from 'ngx-file-drop';
import { Member } from '../../models/member.model';
import { MatDialog } from '@angular/material/dialog';
import { UserService } from '../../services/user.service';
import { InviteMemberDialogComponent } from '../../components/invite-member-dialog/invite-member-dialog.component';
import { IUser, ProjectRole } from '../../models/user.model';
import { response } from 'express';
import { concat, first } from 'rxjs';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { IProjectTaskStatus } from '../../models/task.model';
import { LoadingService } from '../../services/loading.service';
import { Sort } from '@angular/material/sort';
import { UserService as UserProfileService } from '../../services/user-profile-service.service';

@Component({
  selector: 'app-new-project',
  templateUrl: './new-project.component.html',
  styleUrl: './new-project.component.css'
})
export class NewProjectComponent implements OnInit{

  addProjectRequest: IAddProject = {
    name: "",
    description: "",
    startline: new Date,
    deadline: new Date,
    statusId : 0,
    parentId : 0
  }

  newProjectForm = new FormGroup({
    title: new FormControl('', [Validators.required]),
    description: new FormControl(),
    startDate: new FormControl(),
    endDate: new FormControl()
  });

  //members: Member[] = [];
  filteredMembers: MemberRole[] = [];
  projectRoles: ProjectRole[] = [];
  taskStatuses: IProjectTaskStatus[] = [];
  defaultStatuses: IProjectTaskStatus[] = [
    {projectId: 0, taskStatusName:'TO DO', taskColor: "#30abdb"}, 
    {projectId: 0, taskStatusName:'IN PROGRESS', taskColor: "#ebf21f"}, 
    {projectId: 0, taskStatusName:'REVIEW', taskColor: "#30abdb"},
    {projectId: 0, taskStatusName:'DONE', taskColor: "#30abdb"}]
  public subprojects: [] = [];
  alreadyExistsError: boolean = false;
  sortedData: MemberRole[] = [];
  user: any = {};

  constructor(private projectService: ProjectService, 
    private userService: UserService, 
    public matDialog: MatDialog, 
    private router: Router, 
    private toastr: ToastrService,
    private loadingService : LoadingService,
    private userProfileService: UserProfileService){
  }

  public ngOnInit()
  { 
    this.loadingService.showLoader();
    this.userService.GetAllProjectRoles().subscribe(
      {
        next: (roles) =>
        {
          this.projectRoles = roles;
          console.log("PROJECT ROLES: ", this.projectRoles);
        },
        error: (response) =>
        {
          console.log("Error fetching project roles: ", response);
        }
      }
    )
    //this.currentUserId = this.userProfileService.getUserDetails() ? this.userProfileService.getUserDetails().userId : 0;
    this.userProfileService.getUserDetails().subscribe(
      {
        next: (user) =>
        {
          this.user = user; 
          console.log(this.user);
        },
        error: (response) =>
        {
          console.log("Greska pri dovlacenju detalja o korisniku.");  
        }
      }
    );
    console.log("CURRENT USER ID: ", this.userProfileService.getUserDetails());
    this.loadingService.hideLoader();
  }

  checkTitle()
  {
    if(this.newProjectForm.value.title?.trim() == '')
      return true;

    return false;
  }

  checkFirstLetter()
  {
    const firstChar = this.newProjectForm.value.title?.charAt(0);
    if(this.newProjectForm.value.title != '' && !firstChar?.match(/[A-Za-z]/))
      return true;

    return false;
  }

  checkDate()
  {
    if(this.newProjectForm.value.startDate > this.newProjectForm.value.endDate)
      return true;

    return false;
  }

  projectId: number = 0;

  addProject()
  {
    this.alreadyExistsError = false;
    this.addProjectRequest.name = this.newProjectForm.value.title ?? null;
    this.addProjectRequest.description = this.newProjectForm.value.description ?? null;
    this.addProjectRequest.startline = this.newProjectForm.value.startDate ?? null;
    this.addProjectRequest.deadline = this.newProjectForm.value.endDate ?? null

    console.log("ADD PROJECT REQUEST: ", this.addProjectRequest);
    this.loadingService.showLoader();
    this.projectService.createNewProject(this.addProjectRequest).subscribe(
      {
        next: async (project: NewProjectReturn) => {
          console.log(project);
          this.projectId = project.id;

          if(this.files)
          {
            for(let droppedFile of this.files)
            {
              const fileEntry = droppedFile.fileEntry as FileSystemFileEntry;
              fileEntry.file((file: File) => 
              {
                this.uploadFile(file)
              });
            }
          }

          this.addMembers();
          this.addStatuses();

          await this.delay(500);
          
          this.projectService.notifyAboutNewProject(this.projectId);
          this.router.navigate(['/projects']);
          //this.loadingService.hideLoader();
          this.toastr.success('Project successfully added! :)');
        },
        error: (response) => {
          console.log(response); 
          this.loadingService.hideLoader();
          //Ako ne prodje dodavanje, verovatno je zbog toga sto vec postoji projekat sa istim nazivom
          // NE nego mora da se setuju title, desc, start date i end date
          this.alreadyExistsError = true;
        }
      }
    );
  }

  delay(ms: number) {
    return new Promise( resolve => setTimeout(resolve, ms) );
  }

  addMembers()
  {
    for(let member of this.filteredMembers)
    {
      this.projectService.AddProjectMember(this.projectId, member.member.userId, member.roleId).subscribe(
        {
          next: (response) => {
            console.log("Uspesno dodat clan: ", member);
          },
          error: (response) => {
            console.log("Greska pri dodavanju clana: ", member);
          }
        }
      );
    }
  }

  addStatuses()
  {

    for(let status of this.taskStatuses)
    {
      this.projectService.addTaskStatusToProject(this.projectId, status).subscribe(
        {
          next: (response) => {
            console.log("Uspesno dodat status: ", status);
          },
          error: (response) => {
            console.log("Greska pri dodavanju statusa: ", status);
          }
        }
      )
    }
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

  uploadFile(file : File)
  {
    this.projectService.uploadProjectFile(this.projectId, file).subscribe(
    {
      next: (response) => {
        console.log('Uspesno dodat fajl: ', file);
      },
      error: (response) => {
        console.error('Greska pri dodavanju fajla: ', file);
      }
    });
  }

  openInviteDialog(): void 
  {
    let possible_members: IUser[] = [];
    
    this.userService.getAllUsers().subscribe(
    {
      next: (response) => {
        possible_members = response;

        possible_members = possible_members.filter(member => {
          return this.filteredMembers.findIndex((item: MemberRole) => item.member.userId === member.userId) === -1;
        });

        possible_members = possible_members.filter(member => member.username != this.user.username);

        const dialogRef = this.matDialog.open(InviteMemberDialogComponent, {
          data: { members: possible_members}
        });
      
        dialogRef.afterClosed().subscribe(newMembers => {
          if(newMembers)
          {
            newMembers.forEach((newMember: { id: number; projectRole: number; }, index: number) =>
            {
              this.filteredMembers.push(
                {
                member: 
                  possible_members[possible_members.findIndex((user: IUser) => user.userId == newMember.id)], 
                roleId: newMember.projectRole, 
                roleName: this.projectRoles[this.projectRoles.findIndex(role => role.id == newMember.projectRole)]?.name
                });
            })
            
            this.sortedData = this.filteredMembers.slice();

            console.log("FILTERED MEMBERS: ", this.filteredMembers);
            this.loadingService.hideLoader();
          }
          else
          {
            console.log("NO ADDED MEMBERS");
          }
        });
      },
      error: (err) => 
      {
        console.error('Error occurred while fetching all members: ', err);
      }
    });
  }

  public removeMember(index: number)
  {
    console.log(index);
    this.sortedData.splice(index, 1);

    this.filteredMembers = this.sortedData.slice();
  }

  validStatus: boolean = true;
  public addTaskStatus(element: HTMLInputElement)
  {
    this.validStatus = true;
    if(element.value.trim() != "")
    {
      if(this.taskStatuses.findIndex(status => status.taskStatusName.toLowerCase() == element.value.trim().toLowerCase()) == -1)
      {
        this.taskStatuses.push({projectId: 0, taskStatusName: element.value, taskColor: "#eeeeee"});
        element.value = "";
      }
      else
      {
        this.validStatus = false;
      }
    }
    else
    {
      element.value = "";
    }
  }

  public removeTaskStatus(index: number)
  {
    this.taskStatuses.splice(index, 1);
  }

  public removeDefaultTaskStatus(index: number)
  {
    this.defaultStatuses.splice(index, 1);
  }

  sortData(sort: Sort) {
    this.sortedData = this.filteredMembers.slice();

    if (!sort.active || sort.direction === '') {
      return;
    }

    this.sortedData.sort((a, b) => {
      const isAsc = sort.direction === 'asc';
      switch (sort.active) {
        case 'name':
          return compare((a.member.firstName + a.member.lastName), (b.member.firstName + b.member.lastName), isAsc);
        case 'role':
          return compare(a.roleId, b.roleId, isAsc);
        default:
          return 0;
      }
    });
  }
}


export interface MultiselectOptions<T>
{
  element: T,
  checked: boolean
}

export interface MemberRole
{
  member: IUser,
  roleId: number,
  roleName: string
}

function compare(a: number | string | Date, b: number | string | Date, isAsc: boolean) {
  return (a < b ? -1 : 1) * (isAsc ? 1 : -1);
}