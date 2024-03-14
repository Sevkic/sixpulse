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

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.url.subscribe(segments => {
      if (segments.length === 1 && segments[0].path === 'projects') {
        this.config = this.projectConfig;
      } else if (segments.length > 1 && segments[0].path === 'projects' && segments[1].path === 'project') {
        this.config = this.projectConfig;
      }
    });
  }

  toggleExpand(event: Event) {
    event.stopPropagation(); // Stop event propagation
    this.expanded = !this.expanded;
  }
  projectConfig: ExpandableBarConfig = {
    inputs: [
      { label: 'Title', type: 'text' },
      { label: 'Start Date', type: 'date' }, 
      { label: 'End Date', type: 'date'}, 
      { label: 'Priority', type: 'select', options: [
          { label: '', value: '' }, // Empty default option
          { label: 'Option 1', value: 'option1' },
          { label: 'Option 2', value: 'option2' },
          // Add more options as needed
        ]
      },
      { label: 'Status', type: 'select', options: [
          { label: '', value: '' }, // Empty default option
          { label: 'Option A', value: 'optionA' },
          { label: 'Option B', value: 'optionB' },
          // Add more options as needed
        ]
      },
      { label: 'Assignee', type: 'select', options: [
          { label: '', value: '' }, // Empty default option
          { label: 'Option X', value: 'optionX' },
          { label: 'Option Y', value: 'optionY' },
          // Add more options as needed
        ]
      },
      { label: 'Subproject', type: 'select', options: [
          { label: '', value: '' }, // Empty default option
          { label: 'Subproject 1', value: 'subproject1' },
          { label: 'Subproject 2', value: 'subproject2' },
          // Add more options as needed
        ]
      }
    ],
    buttons: [
      { text: 'CLEAR', action: () => this.clearFilters() },
      { text: 'APPLY FILTERS', action: () => this.applyFilters() }
    ]
  };
  
  taskConfig: ExpandableBarConfig = {
    inputs: [
      { label: 'Title', type: 'text' },
      { label: 'Start Date', type: 'date'}, 
      { label: 'End Date', type: 'date'}, 
      { label: 'Status', type: 'select', options: [
          { label: '', value: '' }, // Empty default option
          { label: 'Option 1', value: 'option1' },
          { label: 'Option 2', value: 'option2' },
          // Add more options as needed
        ]
      },
      { label: 'Owner', type: 'select', options: [
          { label: '', value: '' }, // Empty default option
          { label: 'Option A', value: 'optionA' },
          { label: 'Option B', value: 'optionB' },
          // Add more options as needed
        ]
      }
    ],
    buttons: [
      { text: 'CLEAR', action: () => this.clearFilters() },
      { text: 'APPLY FILTERS', action: () => this.applyFilters() }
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
