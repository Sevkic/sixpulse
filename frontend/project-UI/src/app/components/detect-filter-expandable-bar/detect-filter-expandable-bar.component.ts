import { Component, OnInit } from '@angular/core';
import { ExpandableBarConfig } from '../../interface/filter-bar-config.interface';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-detect-filter-expandable-bar',
  templateUrl: './detect-filter-expandable-bar.component.html',
  styleUrls: ['./detect-filter-expandable-bar.component.css']
})
export class DetectFilterExpandableBarComponent implements OnInit {
  config!: ExpandableBarConfig;
  expanded = false; // Define expanded property
  
  title: string = '';
  startDate: Date = new Date();
  endDate: Date = new Date();
  selectedPriority: string = '';
  selectedStatus: string = '';
  selectedAssignee: string = '';
  selectedSubproject: string = '';

  statusOptions: any[] = [
    { label: 'Select Status', value: '' },
    { label: 'Option A', value: 'optionA' },
    { label: 'Option B', value: 'optionB' }
  ];

  assigneeOptions: any[] = [
    { label: 'Select Assignee', value: '' },
    { label: 'Option X', value: 'optionX' },
    { label: 'Option Y', value: 'optionY' }
  ];

  subprojectOptions: any[] = [
    { label: 'Select Subproject', value: '' },
    { label: 'Subproject 1', value: 'subproject1' },
    { label: 'Subproject 2', value: 'subproject2' }
  ];

  priorityOptions = [
    { label: 'Low', value: 3 },
    { label: 'Medium', value: 2 },
    { label: 'High', value: 1 }
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
   
  }

  toggleExpand(event: Event) {
    event.stopPropagation(); // Stop event propagation
    this.expanded = !this.expanded;
  }

  clearFilters() {
    // Logic to clear filters
    console.log('Filters cleared');
  }

  applyFilters() {
    // Logic to apply filters
    console.log('Filters applied');
  }


  getImageUrl(priority: number): string {
    switch (priority) {
        case 1:
            return '../../assets/images/high-priority.svg';
        case 2:
          return '../../assets/images/medium-priority.svg';
        case 3:
          return '../../assets/images/low-priority.svg';
        //case 4:
        //  return '../../assets/images/priority-very low.png';
        default:
          return "";
    }
  }

  getPriorityLabel(priorityValue: number): string {
    // Implement logic to return the label (e.g., "High", "Medium", "Low") based on priority value
    // For example:
    switch (priorityValue) {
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
