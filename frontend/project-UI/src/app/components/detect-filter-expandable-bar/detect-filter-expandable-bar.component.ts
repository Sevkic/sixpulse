import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ExpandableBarConfig } from './detect-filter-expandable-bar-config.interface';

@Component({
  selector: 'app-detect-filter-expandable-bar',
  templateUrl: './detect-filter-expandable-bar.component.html',
  styleUrls: ['./detect-filter-expandable-bar.component.css']
})
export class DetectFilterExpandableBarComponent {
  config!: ExpandableBarConfig;
  expanded = false; // Define expanded property
  toggleExpand(event: Event) {
    event.stopPropagation(); // Stop event propagation
    this.expanded = !this.expanded;
  }

  constructor(private router: Router) {
    if (this.router.url === '/projects') {
      this.config = this.projectConfig;
    } else if (this.router.url === '/tasks') {
      this.config = this.taskConfig;
    }
  }

  projectConfig: ExpandableBarConfig = {
    title: 'Filters',
    inputs: [
      { label: 'Title', type: 'text' },
      { label: 'Start Date', type: 'date' },
      { label: 'End Date', type: 'date' },
      { label: 'Status', type: 'select' },
      { label: 'Owner', type: 'select' }
    ],
    buttons: [
      { text: 'Clear', action: () => this.clearFilters() },
      { text: 'Apply Filters', action: () => this.applyFilters() }
    ]
  };

  taskConfig: ExpandableBarConfig = {
    title: 'Filters',
    inputs: [
      { label: 'Title', type: 'text' },
      { label: 'Start Date', type: 'date' },
      { label: 'End Date', type: 'date' },
      { label: 'Priority', type: 'select' },
      { label: 'Status', type: 'select' },
      { label: 'Assignee', type: 'select' },
      { label: 'Subproject', type: 'select' }
    ],
    buttons: [
      { text: 'Clear', action: () => this.clearFilters() },
      { text: 'Apply Filters', action: () => this.applyFilters() }
    ]
  };

  clearFilters() {
    // Logic to clear filters
    console.log('Filters cleared');
  }

  applyFilters() {
    // Logic to apply filters
    console.log('Filters applied');
  }
}
