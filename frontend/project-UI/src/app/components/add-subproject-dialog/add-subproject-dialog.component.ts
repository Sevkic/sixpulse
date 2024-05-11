import { Component, Inject } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { TaskService } from '../../services/task.service';


@Component({
  selector: 'app-add-subproject-dialog',
  templateUrl: './add-subproject-dialog.component.html',
  styleUrls: ['./add-subproject-dialog.component.css']
})
export class AddSubprojectDialogComponent {
  addSubprojectForm: FormGroup;

  constructor(
    public dialogRef: MatDialogRef<AddSubprojectDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private formBuilder: FormBuilder,
    private taskService: TaskService
  ) {
    this.addSubprojectForm = this.formBuilder.group({
      name: ['', Validators.required],
      description: [''],
      deadline: ['', Validators.required], 
      startline: ['', Validators.required],
      parentId: [data.parentId]
    });
  }

  addSubproject(): void {
    console.log("Pozvann");
    if (this.addSubprojectForm.valid) {
      this.taskService.addSubproject(this.addSubprojectForm.value).subscribe(
        (response) => {
          console.log('Potprojekat uspešno dodat:', response);
          this.dialogRef.close();
        },
        (error) => {
          console.error('Greška pri dodavanju potprojekta:', error);
        }
      );
    } else {
    }
  }
}
