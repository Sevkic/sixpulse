import { DialogRef } from '@angular/cdk/dialog';
import { Component, Inject } from '@angular/core';
import { TaskService } from '../../../services/task.service';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { TaskMember } from '../../../models/task.model';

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
  filtered: TaskMember[] = [];
  pageSize: number = 5;
  currentPage: number = 1;
  totalPages: number;
  members: TaskMember[];

  constructor(
    public dialogRef: DialogRef<AddMemberToTaskDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private toastr: ToastrService,
    private taskService: TaskService,
  ) {
    this.membersWithCheckStatus = this.data.members.map((member: any) => ({ id: member.userId, checked: false }));
    this.filtered = this.data.members.map((member: TaskMember) => (member));
    this.totalPages = Math.ceil(this.filtered.length / this.pageSize);
    this.loadPage(this.currentPage);
  }

  checkMember(userId: number): void {
    const memberIndex = this.membersWithCheckStatus.findIndex(member => member.id === userId);
    if (memberIndex !== -1) {
      this.membersWithCheckStatus[memberIndex].checked = !this.membersWithCheckStatus[memberIndex].checked;
    }
  }

  isChecked(userId: number): boolean {
    const memberIndex = this.membersWithCheckStatus.findIndex(member => member.id === userId);
    if (memberIndex !== -1) {
      return this.membersWithCheckStatus[memberIndex].checked;
    }
    return false;
  }

  hasCheckedMembers(): boolean {
    return this.membersWithCheckStatus.some(member => member.checked);
  }

  addMembers() {
    this.membersWithCheckStatus.map((newMember) => {

      if (newMember.checked == false)
        return

      if (this.data.taskId !== undefined) {
        this.taskService.addMemberToTask(newMember.id, this.data.taskId).subscribe({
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

  public search(searchInput: string) {
    if (searchInput.trim() != "") {
      this.filtered = [];
      let regex = new RegExp(searchInput.trim(), "i");
      for (let member of this.data.members) {
        if (regex.test(member.firstName + " " + member.lastName)) {
          this.filtered.push(member);
        }
      }
    }
    else {
      this.filtered = this.data.members.map((member: TaskMember) => (member));
    }
    this.loadPage(this.currentPage);
  }

  loadPage(page: number) {
    const startIndex = (page - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.members = this.filtered.slice(startIndex, endIndex);
  }

  nextPage() {
    if (this.currentPage < Math.ceil(this.filtered.length / this.pageSize)) {
        this.currentPage++;
        this.loadPage(this.currentPage);
    }
  }

  prevPage() {
    if (this.currentPage > 1) {
        this.currentPage--;
        this.loadPage(this.currentPage);
    }
  }
}
