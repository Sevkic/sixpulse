import { Component, OnInit, ViewChild } from '@angular/core';
import { finalize, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { random, randomItems } from './helper';
import { GanttBaselineItem, GanttItem, GanttPrintService, GanttSelectedEvent, GanttTableDragDroppedEvent, GanttTableDragEndedEvent, GanttTableDragStartedEvent, GanttView, GanttViewType, NgxGanttComponent } from '@worktile/gantt';


@Component({
    selector: 'app-timeline-view',
    templateUrl: './timeline-view.component.html',
    styleUrls: ['./timeline-view.component.css'],
    providers: [GanttPrintService]
})
export class TimelineViewComponent implements OnInit {
    views = [
        { name: 'Day', value: GanttViewType.day },
        { name: 'Week', value: GanttViewType.week },
        { name: 'Month', value: GanttViewType.month },
        { name: 'Year', value: GanttViewType.year }
    ];

    @ViewChild('gantt') ganttComponent!: NgxGanttComponent;
    viewType: GanttViewType = GanttViewType.month;
    selectedViewType: GanttViewType = GanttViewType.month;

    isBaselineChecked = false;
    loading = false;

    items: GanttItem[] = [
      { id: '000001', title: 'Task 1', start: 1617361997, end: 1625483597, links: ['000003', '000004', '0000029'] },
      { id: '000002', title: 'Task 2', start: 1610536397, end: 1610622797},
      { id: '000003', title: 'Task 3', start: 1628507597, end: 1633345997},
      { id: '000005', title: 'Task 5', start: 1628075597, end: 1629544397, color: '#709dc1' },
      { id: '000006', title: 'Task 6', start: 1641121997, end: 1645528397 },
      { id: '000007', title: 'Task 7', start: 1639393997, end: 1640862797 },
      { id: '000009', title: 'Task 9', start: 1639307597, end: 1640344397 },
    ];

    toolbarOptions = {
        viewTypes: [GanttViewType.day, GanttViewType.week, GanttViewType.month]
    };

    baselineItems: GanttBaselineItem[] = [];

    viewOptions = {
        dateFormat: {
          year: `yyyy`,
          yearQuarter: `QQQ 'of' yyyy`,
          yearMonth: `LLLL yyyy'(week' w ')'`,
          month: 'LLLL',
          week : 'ww'
        }
    };

    constructor(private printService: GanttPrintService) {}

    ngOnInit(): void {
        // Inicijalizacija
    }
    

    barClick(event: any) {
      // Implementacija klika na traku
      console.log('Clicked on bar', event);
      // Dodajte logiku za prikaz detalja ili izvršenje akcija na osnovu klika
      // Razmisliti sta da se desi na klik taska
    }

    lineClick(event: any) {
      // Implementacija klika na liniju
      console.log('Clicked on line', event);
      // Dodajte logiku za prikaz detalja ili izvršenje akcija na osnovu klika
      // Razmisliti sta da se desi na klik veze izmedju 2 taska
    }

    dragMoved(event: any) {
      // Implementacija pomeranja
      console.log('Item is being dragged', event);
      // Dodajte logiku za osvežavanje prikaza ili ažuriranje podataka tokom pomeranja
    }

    dragEnded(event: any) {
        // Implementacija pomeranja
        console.log('Item is being dragged - ended', event);
        // Promeniti zapravo vreme taska
        // Dodajte logiku za osvežavanje prikaza ili ažuriranje podataka tokom pomeranja
    }

    selectedChange(event: GanttSelectedEvent) {
      event.current && this.ganttComponent.scrollToDate(Number(event.current?.start));
      // Implementacija promene selekcije
      console.log('Selected item changed', event);
      // Dodajte logiku za ažuriranje prikaza ili izvršenje akcija na osnovu izabranih stavki
    }

    linkDragEnded(event: any) {
        console.log(event)
    }

    print(name: string) {
        this.printService.print(name);
    }

    scrollToToday() {
        // Implementacija skrolovanja na današnji datum
    }

    switchChange() {
      // Implementacija promene prekidača za osnovni raspored
      console.log('Baseline switch changed');
      // Dodajte logiku za uključivanje ili isključivanje prikaza osnovnog rasporeda
}

    selectView(type: GanttViewType) {
        this.viewType = type;
        this.selectedViewType = type;
    }

    viewChange(event: GanttView) {
        // Implementacija promene prikaza
        this.selectedViewType = event.viewType;
    }

    refresh() {
        // Implementacija osvežavanja
        this.loading = true;
        of(randomItems(30))
            .pipe(
                delay(2000),
                finalize(() => {
                    this.loading = false;
                })
            )
            .subscribe((res) => {
                this.items = res;
            });
    }

    onDragDropped(event: GanttTableDragDroppedEvent) {
        // Implementacija završetka povlačenja
    }

    onDragStarted(event: GanttTableDragStartedEvent) {
        // Implementacija početka povlačenja
    }

    onDragEnded(event: GanttTableDragEndedEvent) {
        // Implementacija završetka povlačenja
    }
}
