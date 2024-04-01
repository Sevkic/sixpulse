import { DialogRef } from '@angular/cdk/dialog';
import { Component } from '@angular/core';

@Component({
  selector: 'app-new-todo-dialog',
  templateUrl: './new-todo-dialog.component.html',
  styleUrl: './new-todo-dialog.component.css'
})
export class NewTodoDialogComponent {

  constructor(public dialogRef: DialogRef<string>) 
  {}
}
