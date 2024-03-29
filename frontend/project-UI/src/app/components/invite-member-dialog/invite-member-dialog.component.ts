import { DialogRef, DIALOG_DATA } from '@angular/cdk/dialog';
import { Component } from '@angular/core';
import { MaterialModule } from '../../material/material.module';

@Component({
  selector: 'app-invite-member-dialog',
  templateUrl: './invite-member-dialog.component.html',
  styleUrl: './invite-member-dialog.component.css',
  standalone: true,
  imports: [MaterialModule]
})
export class InviteMemberDialogComponent 
{
  constructor(public dialogRef: DialogRef<string>) 
  {}
}