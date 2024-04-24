import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-overview',
  templateUrl: './overview.component.html',
  styleUrls: ['./overview.component.css']
})
export class OverviewComponent {

  @Input() chartData: number[] = [];
  @Input() chartTitle: string = '';

  selectedTab: string = 'PROJECT PROGRESS';

  constructor() {
    this.loadChartData('PROJECT PROGRESS');
  }

  selectTab(tabName: string) {
    this.selectedTab = tabName;
    this.loadChartData(tabName);
  }

  loadChartData(tabName: string) {
    if (tabName === 'PROJECT PROGRESS') {
      this.chartData = [10, 20, 30];
      this.chartTitle = 'PROJECT PROGRESS';
    } else if (tabName === 'TASK STATUS') {
      this.chartData = [5, 15, 25];
      this.chartTitle = 'TASK STATUS';
    } else if (tabName === 'TASK PRIORITY') {
      this.chartData = [8, 18, 28];
      this.chartTitle = 'TASK PRIORITY';
    }else if (tabName == 'USER TASK LOAD') {
      this.chartData = [1, 1, 1];
      this.chartTitle = 'USER TASK LOAD';
    }else if (tabName == 'DEAD LINES') {
      this.chartData = [10 ,15 ,30];
      this.chartTitle = 'DEAD LINES';
    }
  }
}
