import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-confirm-delete-dialog',
  templateUrl: './confirm-delete-dialog.component.html',
  styleUrl: './confirm-delete-dialog.component.css'
})
export class ConfirmDeleteDialogComponent {
  
  dialogHeader: string = "";
  dialogContent: string = "";

  constructor(
    public dialogRef: MatDialogRef<string>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) { 
    this.dialogHeader = data.header;
    this.dialogContent = data.content;
  }

  cancel()
  {
    this.dialogRef.close();
  }

  confirm()
  {
    this.dialogRef.close({dialogResult: true});
  }
}
