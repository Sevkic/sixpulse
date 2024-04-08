import { DialogRef } from '@angular/cdk/dialog';
import { Component, Inject } from '@angular/core';
import { TaskService } from '../../../services/task.service';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';

interface MemberWithCheckStatus {
  id: number;
  checked: boolean;
}

@Component({
  selector: 'app-add-member-to-task-dialog',
  templateUrl: './add-member-to-task-dialog.component.html',
  styleUrls: ['./add-member-to-task-dialog.component.css']
})
export class AddMemberToTaskDialogComponent {

  membersWithCheckStatus: MemberWithCheckStatus[] = [];

  constructor(
    public dialogRef: DialogRef<string>, 
    private taskService: TaskService,  
    @Inject(MAT_DIALOG_DATA) public data: any,
    private toastr: ToastrService
  ) { 
    this.membersWithCheckStatus = data.members.map((member: any) => ({ id: member.userId, checked: false }));
  }
  
  checkMember(userId: number): void {
    const memberIndex = this.membersWithCheckStatus.findIndex(member => member.id === userId);
    if (memberIndex !== -1) {
      this.membersWithCheckStatus[memberIndex].checked = !this.membersWithCheckStatus[memberIndex].checked;
    }
  }

  hasCheckedMembers(): boolean {
    return this.membersWithCheckStatus.some(member => member.checked);
  }

  addMembers()
  {
     this.membersWithCheckStatus.map((newMember) =>
     {

      if(newMember.checked == false)
        return

      if (this.data.taskId !== undefined) {
        this.taskService.addMemberToTask(newMember.id,this.data.taskId).subscribe({
          next: (response: any) => {
            this.toastr.success('User successfully added to task');
            this.dialogRef.close();
          },
          error: (error) => {
            this.toastr.error('Failed to user to task');
            console.error('Error occurred while adding user to task:', error);
          }
        });
        
      }
     })
  }

}
