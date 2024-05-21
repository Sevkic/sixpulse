import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { Chart } from 'angular-highcharts';

@Component({
  selector: 'app-chart',
  templateUrl: './chart.component.html',
  styleUrls: ['./chart.component.css']  
})
export class ChartComponent implements OnChanges {

  @Input() chartData: any[] = [];
  @Input() chartTitle: string = '';
  @Input() chartType: string = ''; // Tip grafikona
  @Input() chartX: string[] = []; // Dinamički podaci za X osu
  @Input() chartY: string = ''; // Naziv Y ose

  chart: Chart;

  constructor() {}

  ngOnChanges(changes: SimpleChanges) {
    if (changes['chartData'] || changes['chartTitle'] || changes['xAxisCategories'] || changes['yAxisTitle']) {
      this.chart = this.createChart(this.chartData, this.chartTitle, this.chartType, this.chartX, this.chartY);
    }
  }
  
  createChart(data: any[], title: string, type: string, xAxisCategories: string[], yAxisTitle: string): Chart {
    return new Chart({
      chart: {
        type: type
      },
      title: {
        text: title
      },
      xAxis: {
        categories: xAxisCategories,
        title: {
          text: String(xAxisCategories)
        }
      },
      yAxis: {
        title: {
          text: yAxisTitle
        }
      },
      credits: {
        enabled: false
      },
      series: [
        {
          type: 'column',
          name: 'Data',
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
