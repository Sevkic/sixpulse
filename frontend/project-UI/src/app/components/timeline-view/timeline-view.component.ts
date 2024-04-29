import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { finalize, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { GanttBaselineItem, GanttGroup, GanttItem, GanttItemType, GanttLink, GanttLinkDragEvent, GanttLinkLineType, GanttLinkType, GanttPrintService, GanttSelectedEvent, GanttTableDragDroppedEvent, GanttTableDragEndedEvent, GanttTableDragStartedEvent, GanttView, GanttViewType, NgxGanttComponent } from '@worktile/gantt';
import { ActivatedRoute, Router } from '@angular/router';
import { ProjectService } from '../../services/project.service';
import { ToastrService } from 'ngx-toastr';
import { TaskService } from '../../services/task.service';
import { DeleteBlockedTaskDialogComponent } from '../dialogs/delete-blocked-task-dialog/delete-blocked-task-dialog.component';
import { MatDialog } from '@angular/material/dialog';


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
    private taskService: TaskService = inject(TaskService);


    views = [
        { name: 'Day', value: GanttViewType.day },
        { name: 'Week', value: GanttViewType.week },
        { name: 'Month', value: GanttViewType.month },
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
        }
    };

    constructor(private printService: GanttPrintService,private route: ActivatedRoute,private router: Router,private toastr: ToastrService,public dialog: MatDialog) {}


    public ngOnInit() {
        this.projectId = Number(this.route.snapshot.paramMap.get('id'));
        
        this.projectService.getAllTasksProjectGantt(this.projectId).subscribe({
            next: (tasks) => {
                this.items = tasks;
                console.log(tasks)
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
      window.open(`/home/tasks/task/${event.item.id}/details`, '_blank');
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
            console.log(result)
        // this.taskService.unblockTask(first_task,second_task).subscribe(
        //     {
        //     next: (result) => {
        //         this.toastr.success("Link between tasks succesfully removed")
                
        //         const taskToUpdate = this.items.find(item => item.id === first_task.toString());
        //         if (taskToUpdate) {
        //             if (taskToUpdate.links) {
        //                 taskToUpdate.links = taskToUpdate.links.filter(linkId => linkId !== second_task.toString());
        //             }
        //             this.items = [...this.items,taskToUpdate]
        //         }

        //     },
        //     error: (response) => {
        //         this.toastr.error("Link between tasks unsuccesfully removed")
        //         console.log(response);
        //     }
        //     }
        //     );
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
              console.log(response)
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
            // Provera da li je links definisan (ako nije, inicijalizujemo ga kao prazan niz)
            if (!item.links) {
                item.links = [];
            }
            // Dodavanje novog linka u niz links
            const new_links = item.links.filter((link) => link.link.toString() != event.target?.id.toString())
            item.links = [...new_links]

            item?.links?.push({ link: event.target?.id?.toString() || "", type: GanttLinkType.ss });

            this.items = [...this.items, item]
        }


        console.log(event.type)
        this.toastr.success(`NOT YET IMPLEMENTED`);
        
        // this.taskService.blockTask(Number(event.source.id),Number(event.target.id)).subscribe(
            //     {
                //     next: (response) => {
                    //         this.toastr.success(`Task ${event.source.title} is succesfully blocking ${event.target.title}`);
                    //         console.log(response)
                    //     },
                    //     error: (err) => 
                        //     {
                            //         this.toastr.error('Link between two tasks unsuccesfully created');
                            //         console.error('Error occurred while making link with two tasks:', err);
                            //     }
                            //     });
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
