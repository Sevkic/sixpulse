import { Component, OnInit } from '@angular/core';
import { IAddProject } from '../../models/project.model';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ProjectService } from '../../services/project.service';
import { NgxFileDropEntry } from 'ngx-file-drop';
import { Member } from '../../models/member.model';
import { MatDialog } from '@angular/material/dialog';
import { UserService } from '../../services/user.service';
import { InviteMemberDialogComponent } from '../../components/invite-member-dialog/invite-member-dialog.component';
import { ProjectRole } from '../../models/user.model';
import { response } from 'express';

@Component({
  selector: 'app-new-project',
  templateUrl: './new-project.component.html',
  styleUrl: './new-project.component.css'
})
export class NewProjectComponent implements OnInit{

  addProjectRequest: IAddProject = {
    title: "",
    description: "",
    attachments: [],
    members: [],
    startDate: new Date,
    endDate: new Date,
    subprojects: [],
    taskStatuses: []
  }

  newProjectForm = new FormGroup({
    title: new FormControl('', [Validators.required]),
    description: new FormControl(''),
    startDate: new FormControl(),
    endDate: new FormControl()
  });

  //members: Member[] = [];
  filteredMembers: MemberRole[] = [];
  projectRoles: ProjectRole[] = [];
  taskStatuses: string[] = [];
  defaultStatuses: string[] = ['In progress', 'On hold', 'Closed'];

  /*
  public assigneesSelected: Member[] = [];
  public assigneesOptions: MultiselectOptions<Member>[] = [];
  */
  public subprojects: [] = [];

  constructor(private projectService: ProjectService, private userService: UserService, public matDialog: MatDialog){
  }

  public ngOnInit()
  { 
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
  }

  addProject()
  {
    this.addProjectRequest.title = this.newProjectForm.value.title ?? "";
    this.addProjectRequest.description = this.newProjectForm.value.description ?? "";
    //this.addProjectRequest.attachments = this.relativePaths();

    /*
    for(let assignee of this.assigneesSelected)
    {
      this.addTaskRequest.assignees.push(assignee.userId);
    }
    */

    this.addProjectRequest.startDate = this.newProjectForm.value.startDate ?? new Date;
    this.addProjectRequest.endDate = this.newProjectForm.value.endDate ?? new Date;

    //this.projectService.addProject(this.addProjectRequest);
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

  openInviteDialog(): void 
  {
    let possible_members: Member[] = [];
    
    this.userService.getAllUsers().subscribe(
    {
      next: (response) => {
        possible_members = response;

        possible_members = possible_members.filter(member => {
          return this.filteredMembers.findIndex((item: MemberRole) => item.member.userId === member.userId) === -1;
        });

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
                  possible_members[possible_members.findIndex((member: Member) => member.userId == newMember.id)], 
                roleId: newMember.projectRole, 
                roleName: this.projectRoles[this.projectRoles.findIndex(role => role.id == newMember.projectRole)]?.name
                });
            })

            console.log("FILTERED MEMBERS: ", this.filteredMembers);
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
    this.filteredMembers.splice(index, 1);
  }

  validStatus: boolean = true;
  public addTaskStatus(element: HTMLInputElement)
  {
    this.validStatus = true;
    if(element.value.trim() != "")
    {
      if(this.taskStatuses.findIndex(status => status.toLowerCase() == element.value.trim().toLowerCase()) == -1)
      {
        this.taskStatuses.push(element.value);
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
}


export interface MultiselectOptions<T>
{
  element: T,
  checked: boolean
}

export interface MemberRole
{
  member: Member,
  roleId: number,
  roleName: string
}
