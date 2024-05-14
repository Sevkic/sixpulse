import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Member } from '../../models/member.model';
import { ProjectService } from '../../services/project.service';
import { ISubproject } from '../../models/project.model';
import { FormGroup, FormControl } from '@angular/forms';
import { ITaskStatusFull } from '../../models/task.model';
import { FilterServiceService } from '../../services/filter-service.service';

@Component({
  selector: 'app-detect-filter-expandable-bar',
  templateUrl: './detect-filter-expandable-bar.component.html',
  styleUrls: ['./detect-filter-expandable-bar.component.css']
})
export class DetectFilterExpandableBarComponent implements OnInit {
  formGroup: FormGroup;
  expanded = false;
  projectId: number = 0;
  
  assigneeOptions: Member[] = [];
  subprojectOptions: ISubproject[] = [];
  statusesOptions: ITaskStatusFull[] = []
  priorityOptions = [
    { label: "All", value: 0 },
    { label: 'Low', value: 3 },
    { label: 'Medium', value: 2 },
    { label: 'High', value: 1 }
  ];

  constructor(private route: ActivatedRoute, private projectService: ProjectService,private filterService: FilterServiceService) {
    this.formGroup = new FormGroup({
      priority: new FormControl(),
      status: new FormControl(),
      assignee: new FormControl(),
      subproject: new FormControl(),
      endDate: new FormControl(),
      startDate: new FormControl(),
      title: new FormControl()
    });
  }



  ngOnInit() {
    this.projectId = Number(this.route.snapshot.paramMap.get('id'));

    this.projectService.getAllMembersForProject(this.projectId).subscribe({
      next: (members) => {
        this.assigneeOptions = members;
      },
      error: (error) => {
        console.log(error);
      }
    });

    this.projectService.getProjectTaskStatus(this.projectId).subscribe({
      next: (statuses) => {
        console.log(statuses);
        
        this.statusesOptions = statuses;
      },
      error: (error) => {
        console.log(error);
      }
    });

    this.projectService.getAllSubprojectsForProject(this.projectId).subscribe({
      next: (subprojects) => {
        this.subprojectOptions = subprojects;
      },
      error: (error) => {
        console.log(error);
      }
    });
  }

  sendFilterToTables()
  {
    this.filterService.setData(this.formGroup.value);
  }

  toggleExpand(event: Event) {
    event.stopPropagation();
    this.expanded = !this.expanded;
  }

  clearFilters() {
    this.formGroup.reset();
    console.log('Filters cleared');
  }

  applyFilters() {
    const formData = this.formGroup.value;
    console.log('Form Data:', formData);
    this.sendFilterToTables()
  }

  getImageUrl(priority: number): string {
    switch (priority) {
      case 1:
        return '../../assets/images/high-priority.svg';
      case 2:
        return '../../assets/images/medium-priority.svg';
      case 3:
        return '../../assets/images/low-priority.svg';
      default:
        return '';
    }
  }

  getPriorityLabel(priorityValue: number): string {
    switch (priorityValue) {
      case 0:
        return 'All';
      case 1:
        return 'High';
      case 2:
        return 'Medium';
      case 3:
        return 'Low';
      default:
        return 'Unknown';
    }
  }
}
