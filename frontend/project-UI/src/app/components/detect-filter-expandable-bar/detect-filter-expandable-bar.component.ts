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

  priorityOptions: any[] = [
    { label: 'Select Priority', value: '' },
    { label: 'Option 1', value: 'option1' },
    { label: 'Option 2', value: 'option2' }
  ];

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
  
}
