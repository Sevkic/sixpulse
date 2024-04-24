import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { Chart } from 'angular-highcharts';

@Component({
  selector: 'app-chart',
  templateUrl: './chart.component.html',
  styleUrls: ['./chart.component.css']  
})
export class ChartComponent implements OnChanges {

  @Input() chartData: number[] = [];
  @Input() chartTitle: string = '';

  chart: Chart;

  constructor() {}

  ngOnChanges(changes: SimpleChanges) {
    if (changes['chartData'] || changes['chartTitle']) {
      this.chart = this.LineChart(this.chartData, this.chartTitle);
    }
  }
  
  LineChart(data: Array<number>, title: string): Chart {
    return new Chart({
      chart: {
        type: 'line'
      },
      title: {
        text: title
      },
      credits: {
        enabled: false
      },
      series: [
        {
          type: 'line',
          name: 'Line 1',
          data: data,
        }
      ]
    });
  }

  addPoint() {
    const randomValue = Math.floor(Math.random() * 10);
    this.chart.addPoint(randomValue);
  }
}
