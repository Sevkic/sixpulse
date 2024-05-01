import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Task } from '../../../models/task.model'; // assuming Task model
import { GanttItem } from '@worktile/gantt';

@Component({
  selector: 'app-add-link-timeline-dialog',
  templateUrl: './add-link-timeline-dialog.component.html',
  styleUrls: ['./add-link-timeline-dialog.component.css']
})
export class AddLinkTimelineDialogComponent {

  selectedLinkType: number = 1;
  firstTask : GanttItem;
  secondTask : GanttItem;

  linkOptions: any[] = [
    { label: 'Finish to Start', value: 1 },
    { label: 'Finish to Finish', value: 2 },
    { label: 'Start to Start', value: 3 },
    { label: 'Start to Finish', value: 4 },
  ];

  constructor(
    public dialogRef: MatDialogRef<AddLinkTimelineDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) 
  {
    this.firstTask = data.first_task;
    this.secondTask = data.second_task;
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  onConfirm(): void {
    if (this.selectedLinkType) {
      this.dialogRef.close(this.selectedLinkType);
    }
  }

  getLinkTypeDescription(type: number): string {
    switch (type) {
      case 1:
        return "<span style='color:red'>Finish to Start</span>: The second task cannot start until the first task is finished.";
      case 2:
        return "<span style='color:green'>Finish to Finish</span>: The second task cannot finish until the first task is finished.";
      case 3:
        return "<span style='color:blue'>Start to Start</span>: The second task cannot start until the first task starts.";
      case 4:
        return "<span style='color:orange'>Start to Finish</span>: The second task cannot finish until the first task starts.";
      default:
        return "";
    }
  }
  
  
}
