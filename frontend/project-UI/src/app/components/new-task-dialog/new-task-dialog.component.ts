import { DialogRef, DIALOG_DATA } from '@angular/cdk/dialog';
import { Component, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-new-task-dialog',
  standalone: true,
  templateUrl: './new-task-dialog.component.html',
  styleUrl: './new-task-dialog.component.css',
  imports: [FormsModule]
})
export class NewTaskDialogComponent {
  constructor(
    public dialogRef: DialogRef<string>
  ) {}
}
