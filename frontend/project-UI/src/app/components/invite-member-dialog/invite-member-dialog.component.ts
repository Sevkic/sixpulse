import { DialogRef, DIALOG_DATA } from '@angular/cdk/dialog';
import { Component, Inject } from '@angular/core';
import { TaskMember } from '../../models/task.model';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { ProjectService } from '../../services/project.service';
import { InvitedMember } from '../../models/project.model';
import { IUser } from '../../models/user.model';
import { LoadingService } from '../../services/loading.service';

interface MemberWithCheckStatus {
  id: number;
  checked: boolean;
  projectRole: number; //3 - Member, 2 - Project Manager
}

@Component({
  selector: 'app-invite-member-dialog',
  templateUrl: './invite-member-dialog.component.html',
  styleUrl: './invite-member-dialog.component.css'
})
export class InviteMemberDialogComponent 
{
  membersWithCheckStatus: MemberWithCheckStatus[] = [];
  filtered: IUser[] = [];
  sortOrder: number = 1; // redosled sortiranja (1 - rastući, -1 - opadajući)

  constructor(
    public dialogRef: MatDialogRef<InvitedMember[]>, 
    private projectService: ProjectService,  
    @Inject(MAT_DIALOG_DATA) public data: any,
    private toastr: ToastrService,
    private loadingService: LoadingService
  ) { 
    this.membersWithCheckStatus = data.members.map((member: any) => ({ id: member.userId, checked: false, projectRole: member.globalRoleId == 2 ? 2 : 3 }));
    this.filtered = data.members.map((member: IUser) => (member));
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
    this.loadingService.showLoader();
    let newMembers: InvitedMember[] = [];
     this.membersWithCheckStatus.map((newMember) =>
     {
      if(newMember.checked == false)
        return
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
    const memberIndex = this.data.members.findIndex((member: IUser) => member.userId === userId);
    if (memberIndex !== -1) {
      return this.data.members[memberIndex].globalRoleId;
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

  sortTable()
  {
    /*
    // Toggle sorting order
    this.sortOrder = -this.sortOrder;

    // Sort the 'filtered' array based on 'firstName' field
    this.filtered.sort((a, b) => {
      // Multiply by sortOrder to switch between ascending (1) and descending (-1) order
      return this.sortOrder * a.firstName.localeCompare(b.firstName);
    });

    // Log sorting order and sorted array for debugging
    console.log('Sorting order:', this.sortOrder);
    console.log('Sorted array:', this.filtered);
    */
    return this.filtered;
    
  }
}