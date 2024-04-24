import { DialogRef, DIALOG_DATA } from '@angular/cdk/dialog';
import { Component, Inject } from '@angular/core';
import { TaskMember } from '../../models/task.model';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { ProjectService } from '../../services/project.service';
import { InvitedMember } from '../../models/project.model';

interface MemberWithCheckStatus {
  id: number;
  checked: boolean;
  projectRole: number; //1 - Member, 2 - Project Manager
}

@Component({
  selector: 'app-invite-member-dialog',
  templateUrl: './invite-member-dialog.component.html',
  styleUrl: './invite-member-dialog.component.css'
})
export class InviteMemberDialogComponent 
{
  membersWithCheckStatus: MemberWithCheckStatus[] = [];
  filtered: TaskMember[] = [];

  constructor(
    public dialogRef: MatDialogRef<InvitedMember[]>, 
    private projectService: ProjectService,  
    @Inject(MAT_DIALOG_DATA) public data: any,
    private toastr: ToastrService
  ) { 
    this.membersWithCheckStatus = data.members.map((member: any) => ({ id: member.userId, checked: false, projectRole: 3 }));
    this.filtered = data.members.map((member: TaskMember) => (member));
  }
  
  checkMember(userId: number): void {
    const memberIndex = this.membersWithCheckStatus.findIndex(member => member.id === userId);
    if (memberIndex !== -1) {
      this.membersWithCheckStatus[memberIndex].checked = !this.membersWithCheckStatus[memberIndex].checked;
    }
  }

  isChecked(userId: number) : boolean
  {
    const memberIndex = this.membersWithCheckStatus.findIndex(member => member.id === userId);
    if (memberIndex !== -1) {
      return this.membersWithCheckStatus[memberIndex].checked;
    }
    return false;
  }

  hasCheckedMembers(): boolean {
    return this.membersWithCheckStatus.some(member => member.checked);
  }

  addMembers()
  {
    let newMembers: InvitedMember[] = [];
     this.membersWithCheckStatus.map((newMember) =>
     {

      if(newMember.checked == false)
        return

        /*
        this.projectService.AddProjectMember(this.data.projectId, newMember.id, newMember.projectRole).subscribe({
          next: (response: any) => {
            this.toastr.success('User successfully added to project');
            this.dialogRef.close();
          },
          error: (error) => {
            this.toastr.error('Failed to user to task');
            console.error('Error occurred while adding user to project:', error);
          }
        });
        */
        newMembers.push({id: newMember.id, projectRole: newMember.projectRole});
     })
     console.log("DIALOG: ", newMembers);
     this.dialogRef.close(newMembers);
  }

  public search(searchInput: string)
  {
    if(searchInput.trim() != "")
    {
      this.filtered = [];
      let regex = new RegExp(searchInput.trim(), "i");
      for(let member of this.data.members)
      {
        if(regex.test(member.firstName + " " + member.lastName))
        {
          this.filtered.push(member);
        }
      }
    }
    else
    {
      this.filtered = this.data.members.map((member: TaskMember) => (member));
    }
  }

  role(userId: number) : number
  {
    const memberIndex = this.membersWithCheckStatus.findIndex(member => member.id === userId);
    if (memberIndex !== -1) {
      return this.membersWithCheckStatus[memberIndex].projectRole;
    }
    return 1;
  }

  setRole(userId: number, value: string)
  {
    const memberIndex = this.membersWithCheckStatus.findIndex(member => member.id === userId);
    if (memberIndex !== -1) {
      this.membersWithCheckStatus[memberIndex].projectRole = parseInt(value);
    }
  }
}