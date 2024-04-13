import { Component } from '@angular/core';

@Component({
  selector: 'app-detect-filter-expandable-bar-projects',
  templateUrl: './detect-filter-expandable-bar-projects.component.html',
  styleUrls: ['./detect-filter-expandable-bar-projects.component.css']
})
export class DetectFilterExpandableBarProjectsComponent {
  expanded = false;

  constructor() { }

  toggleExpand(event: Event) {
    event.stopPropagation();
    this.expanded = !this.expanded;
  }

  onInputChange(field: string, value: string) {
    console.log(`${field} changed to: ${value}`);
  }

  clearFilters() {
    console.log('Filters cleared');
  }

  applyFilters() {
    console.log('Filters applied');
  }
}
