import { DialogRef } from '@angular/cdk/dialog';
import { Component, Inject } from '@angular/core';
import { TaskService } from '../../../services/task.service';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-new-todo-dialog',
  templateUrl: './new-todo-dialog.component.html',
  styleUrls: ['./new-todo-dialog.component.css']
})
export class NewTodoDialogComponent {

  constructor(
    public dialogRef: MatDialogRef<string>, 
    private taskService: TaskService,  
    @Inject(MAT_DIALOG_DATA) public data: any,
    private toastr: ToastrService // Dodaj ToastrService u konstruktoru
  ) {}

  newTodo = new FormGroup({
    description: new FormControl('', [Validators.required])
  });

  addTodo() {
    const description = this.newTodo.get('description')?.value ?? '';
    
      /*
      const subscription = this.taskService.addTodoToTask(this.data.taskId, description).subscribe({
        next: (response: any) => {
          this.toastr.success('Successfully added todo');
          this.dialogRef.close();
        },
        error: (error) => {
          this.toastr.error('Failed to add todo');
          console.error('Error occurred while adding todo:', error);
        }
      });
      */

      this.dialogRef.close({todo: description});
  }
  
  emptyInput()
  {
    return this.newTodo.get('description')?.value?.trim() == '';
  }
}
