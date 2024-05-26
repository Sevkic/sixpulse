import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { finalize, of } from 'rxjs';
import { delay, first } from 'rxjs/operators';
import { GanttBaselineItem, GanttGroup, GanttItem, GanttItemType, GanttLink, GanttLinkDragEvent, GanttLinkLineType, GanttLinkType, GanttPrintService, GanttSelectedEvent, GanttTableDragDroppedEvent, GanttTableDragEndedEvent, GanttTableDragStartedEvent, GanttView, GanttViewType, NgxGanttComponent } from '@worktile/gantt';
import { ActivatedRoute, Router } from '@angular/router';
import { ProjectService } from '../../services/project.service';
import { ToastrService } from 'ngx-toastr';
import { TaskService } from '../../services/task.service';
import { DeleteBlockedTaskDialogComponent } from '../dialogs/delete-blocked-task-dialog/delete-blocked-task-dialog.component';
import { MatDialog } from '@angular/material/dialog';
import { AddLinkTimelineDialogComponent } from '../dialogs/add-link-timeline-dialog/add-link-timeline-dialog.component';
import { DialogModule } from 'primeng/dialog';
import { FilterService } from 'primeng/api';
import { FilterServiceService, TaskFilter } from '../../services/filter-service.service';


@Component({
    selector: 'app-timeline-view',
    templateUrl: './timeline-view.component.html',
    styleUrls: ['./timeline-view.component.css'],
    providers: [GanttPrintService]
})
export class TimelineViewComponent implements OnInit {

    public projectId : number;
    public items: GanttItem[] = [];
    public groups : GanttGroup[] = []
    public filters : TaskFilter

    private projectService : ProjectService = inject(ProjectService);
    private taskService: TaskService = inject(TaskService);

    displayVideoModal: boolean = false;

    showVideoModal() {
        this.displayVideoModal = true;
    }

    views = [
        { name: 'Day', value: GanttViewType.day },
        { name: 'Week', value: GanttViewType.week },
        { name: 'Year', value: GanttViewType.year }
    ];

    @ViewChild('gantt') ganttComponent!: NgxGanttComponent;
    viewType: GanttViewType = GanttViewType.week;
    selectedViewType: GanttViewType = GanttViewType.week;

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
        },
    };


    constructor(private printService: GanttPrintService,private route: ActivatedRoute,private router: Router,private toastr: ToastrService,private filterService : FilterServiceService,public dialog: MatDialog) {}


    public ngOnInit() {
        this.projectId = Number(this.route.snapshot.paramMap.get('id'));
        this.getAllSubProjects();
        this.getAllProjectTasks();
        
        this.filterService.getFilters().subscribe((filter: TaskFilter | null) => {
            this.filters = filter as TaskFilter;
            this.getAllProjectTasks();
          });

        this.projectService.newProjectSubject.subscribe(
        () => this.getAllSubProjects())

        this.projectService.newTaskSubject.subscribe(
        () => this.getAllProjectTasks())

    }

    // Funkcija za dobijanje svih zadataka projekta
    getAllProjectTasks(): void {
        this.projectService.getAllTasksProjectGantt(this.projectId,this.filters).subscribe({
            next: (tasks) => {
                console.log(this.items);
                
                this.items = tasks;
            },
            error: (response) => {
                console.log(response);
            }
        });
    }

    // Funkcija za dobijanje svih podprojekata za određeni projekat
    getAllSubProjects(): void {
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
                    subprojects.unshift(currentProjectGroup);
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
        console.log('Clicked on bar', event);
        window.open(`/projects/project/${this.projectId}/tasks/task/${event.item.id}/details`, '_blank');
    }

    lineClick(event: any) {
        console.log('Clicked on line', event);
        this.openAddTaskToLinkDialog(event.source.id,event.target.id)
    }

    openAddTaskToLinkDialog(first_task : number,second_task : number): void {
    const dialogRef = this.dialog.open(DeleteBlockedTaskDialogComponent, {
    data: { first_task: first_task, second_task : second_task }
    });

    dialogRef.afterClosed().subscribe(result => {

        if(result)
        {
        this.taskService.removeLinkBetweenTasks(first_task,second_task).subscribe(
            {
            next: (result) => {
                this.toastr.success("Link between tasks succesfully removed")
                this.getAllProjectTasks()
            },
            error: (response) => {
                this.toastr.error("Link between tasks unsuccesfully removed")
                console.log(response);
            }
            }
            );
        }
    });

    }

    dragMoved(event: any) {
        // Implementacija pomeranja
    //   console.log('Item is being dragged', event);
        // Dodajte logiku za osvežavanje prikaza ili ažuriranje podataka tokom pomeranja
    }

    dragEnded(event: any) {
        console.log('Item is being dragged - ended', event);

        this.taskService.updateTaskDatGantt(Number(event.item.id),event.item.start,event.item.end).subscribe(
            {
            next: (response) => {
                this.toastr.success('Task date succesfully updated');
            },
            error: (err) => 
            {
                this.toastr.error('Task date unsuccesfully updated');
                console.error('Error occurred while updating task date:', err);
            }
            });
        
    }

    selectedChange(event: GanttSelectedEvent) {
        event.current && this.ganttComponent.scrollToDate(Number(event.current?.start));
        // Implementacija promene selekcije
        console.log('Selected item changed', event);
        // Dodajte logiku za ažuriranje prikaza ili izvršenje akcija na osnovu izabranih stavki
    }

    linkDragStarted(event : GanttLinkDragEvent)
    {
        console.log(event)
    }

    linkDragEnded(event: GanttLinkDragEvent) {
        
        const item = this.items.find((value) => value.id == event.source.id)
        if (item) {
            if (!item.links) {
                item.links = [];
            }
            // Brisanje baga, koji vec postoji u ovom ganttu
            const new_links = item.links.filter((link) => link.link.toString() != event.target?.id.toString())
            item.links = [...new_links]
            this.items = [...this.items, item]
        }

        const dialogRef = this.dialog.open(AddLinkTimelineDialogComponent, {
            data: { first_task: event.source, second_task : event?.target }
        });

        dialogRef.afterClosed().subscribe((result) => {
            if (result)
            {
                this.taskService.makeLinkBetweenTasks(Number(event.source.id),Number(event.target?.id),result).subscribe({
                    next: (result) => {
                        this.getAllProjectTasks()
                        this.toastr.success("Successfully link created!")
                    },
                    error: (error) => {
                        this.getAllProjectTasks()
                        console.log(error);
                        this.toastr.error("Unsuccessfully link created!")
                    }
                });
            } 
            else
            {
                this.getAllProjectTasks()
                console.log('Dialog closed without result');
            }
        });
    }

    print(name: string) {
        this.printService.print(name);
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
        console.log("1")
        // Implementacija promene prikaza
        this.selectedViewType = event.viewType;
    }
    
    
    onDragDropped(event: GanttTableDragDroppedEvent) {
        console.log("2 : " + event.source.title)
        console.log("2 : " + event.target.group_id)
        // Implementacija završetka povlačenja
    }
    
    onDragStarted(event: GanttTableDragStartedEvent) {
        console.log("3 : " + event.source.title)
        // Implementacija početka povlačenja
    }
    
    onDragEnded(event: GanttTableDragEndedEvent) {
        console.log("4 : " + event.source.title)
        // Implementacija završetka povlačenja
    }
}
