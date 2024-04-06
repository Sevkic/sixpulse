import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { finalize, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { GanttBaselineItem, GanttGroup, GanttItem, GanttPrintService, GanttSelectedEvent, GanttTableDragDroppedEvent, GanttTableDragEndedEvent, GanttTableDragStartedEvent, GanttView, GanttViewType, NgxGanttComponent } from '@worktile/gantt';
import { ActivatedRoute } from '@angular/router';
import { ProjectService } from '../../services/project.service';


@Component({
    selector: 'app-timeline-view',
    templateUrl: './timeline-view.component.html',
    styleUrls: ['./timeline-view.component.css'],
    providers: [GanttPrintService]
})
export class TimelineViewComponent implements OnInit {

    projectId : number | undefined;
    public items: GanttItem[] = [];
    groups : GanttGroup[] = []

    private projectService : ProjectService = inject(ProjectService);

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

    toolbarOptions = {
        viewTypes: [GanttViewType.day, GanttViewType.week, GanttViewType.month]
    };

    viewOptions = {
        dateFormat: {
          year: `yyyy`,
          yearQuarter: `QQQ 'of' yyyy`,
          yearMonth: `LLLL yyyy'(week' w ')'`,
          month: 'LLLL',
          week : 'ww'
        }
    };

    constructor(private printService: GanttPrintService,private route: ActivatedRoute) {}


    public ngOnInit() {
        this.projectId = Number(this.route.snapshot.paramMap.get('id'));
        
        this.projectService.getAllTasksProjectGantt(this.projectId).subscribe({
            next: (tasks) => {

                

                this.items = tasks;
            },
            error: (response) => {
                console.log(response);
            }
        });

        this.projectService.getAllSubProjectsForProjectGantt(this.projectId).subscribe({
            next: (subprojects) => {

                const currentProjectGroupId = this.projectId ? this.projectId.toString() : '';
                const currentProjectGroupTitle = 'Project tasks';
                
                // Provera da li je trenutni projekat već prisutan u listi grupa
                const existingProjectGroup = subprojects.find(group => group.id === currentProjectGroupId);
        
                if (!existingProjectGroup) {
                    // Dodavanje trenutnog projekta kao grupe samo ako već nije prisutan
                    const currentProjectGroup: GanttGroup = {
                        id: currentProjectGroupId,
                        title: currentProjectGroupTitle
                    };
                    subprojects.push(currentProjectGroup);
                }
        
                this.groups = subprojects;

            },
            error: (response) => {
                console.log(response);
            }
        });

      
    }

    goToToday() {
        this.ganttComponent.scrollToToday();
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
