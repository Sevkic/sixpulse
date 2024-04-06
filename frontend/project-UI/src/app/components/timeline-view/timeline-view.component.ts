import { Component } from '@angular/core';
import { GanttViewOptions, GanttViewType } from '@worktile/gantt';

@Component({
  selector: 'app-timeline-view',
  templateUrl: './timeline-view.component.html',
  styleUrls: ['./timeline-view.component.css'] // Ispravljena linija
})
export class TimelineViewComponent {

  viewType: GanttViewType = GanttViewType.month;
  selectedViewType: GanttViewType = GanttViewType.month;

  views = [
    {
        name: 'Dnevno',
        value: GanttViewType.day
    },
    {
        name: 'Nedeljno',
        value: GanttViewType.week
    },
    {
        name: 'Mesecno',
        value: GanttViewType.month
    },
    {
        name: 'Godisnje',
        value: GanttViewType.year
    }
];

  items: any[] = [
    { id: '1', title: 'Task 1', start: 1649096400000, end: 1649182800000 },
    { id: '2', title: 'Task 2', start: 1648939200000, end: 1649125200000 },
    { id: '3', title: 'Task 3', start: 1648753200000, end: 1649005200000 },
    { id: '4', title: 'Task 4', start: 1648753200000, end: 1649005200000 },
    { id: '5', title: 'Task 5', start: 1648753200000, end: 1649005200000 },
    { id: '6', title: 'Task 6', start: 1648753200000, end: 1649005200000 },
    { id: '7', title: 'Task 7', start: 1648753200000, end: 1649005200000 },
    { id: '8', title: 'Task 8', start: 1648753200000, end: 1649005200000 },
    { id: '9', title: 'Task 9', start: 1648753200000, end: 1649005200000 },
    { id: '10', title: 'Task 10', start: 1648753200000, end: 1649005200000 },
    { id: '11', title: 'Task 11', start: 1648753200000, end: 1649005200000 }
  ];


  viewOptions: GanttViewOptions = {
    dateFormat: {
      year: `yyyy`,
      yearQuarter: `QQQ 'of' yyyy`,
      yearMonth: `LLLL yyyy'(week' w ')'`,
      month: 'LLLL',
      week : 'ww'
    }
  };

  selectView(type: GanttViewType) {
    this.viewType = type;
    this.selectedViewType = type;
  }

}
