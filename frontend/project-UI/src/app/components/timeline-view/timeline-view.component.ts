import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { finalize, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { GanttBaselineItem, GanttGroup, GanttItem, GanttItemType, GanttLink, GanttLinkDragEvent, GanttLinkType, GanttPrintService, GanttSelectedEvent, GanttTableDragDroppedEvent, GanttTableDragEndedEvent, GanttTableDragStartedEvent, GanttView, GanttViewType, NgxGanttComponent } from '@worktile/gantt';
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
    // public items: GanttItem[] = [];
    groups : GanttGroup[] = []

    example1 : GanttLink = {link : "000001", type : GanttLinkType.ff, color : {default : "yellow", active : "purple"}}
    example2 : GanttLink = {link : "000002", type : GanttLinkType.fs,}
    example3 : GanttLink = {link : "000003", type : GanttLinkType.sf}
    example4 : GanttLink = {link : "000004", type : GanttLinkType.ss}

    items: GanttItem[] = [
        { id: '000000', title: 'Task 0', start: 1627729997, end: 1627769997, links : [this.example1,this.example2,this.example3,this.example4] },
        // { id: '000001', title: 'Task 1', start: 1617361997, end: 1625483597, links: ['000003', '000004', '000000'],  },
        { id: '000001', title: 'Task 1', start: 1627729997, end: 1627769997, type : GanttItemType.range},
        { id: '000002', title: 'Task 2', start: 1627729997, end: 1627769997, progress: 0.5 },
        { id: '000003', title: 'Task 3', start: 1627729997, end: 1627769997, itemDraggable: false },
        { id: '000004', title: 'Task 4', start: 1627729997 },
        { id: '000005', title: 'Task 5', start: 1627729997, end: 1627769997, color: '#709dc1' },
        { id: '000006', title: 'Task 6', start: 1641121997, end: 1627769997 },
        { id: '000007', title: 'Task 7', start: 1639393997, end: 1640862797 },
        { id: '000008', title: 'Task 8', end: 1628783999, color: '#709dc1' },
        { id: '000009', title: 'Task 9', start: 1639307597, end: 1640344397 },
        { id: '0000010', title: 'Task 10', start: 1609067597, end: 1617275597 },
        { id: '0000011', title: 'Task 11', start: 1611918797, end: 1611918797 },
        { id: '0000012', title: 'Task 12', start: 1627816397, end: 1631358797 },
        { id: '0000013', title: 'Task 13', start: 1625051597, end: 1630667597, links: ['0000012'] },
        { id: '0000014', title: 'Task 14', start: 1627920000, end: 1629129599 },
        { id: '0000015', title: 'Task 15', start: 1633259597, end: 1639480397 },
        { id: '0000016', title: 'Task 16', start: 1624965197, end: 1627211597 },
        { id: '0000017', title: 'Task 17', start: 1641035597, end: 1649157197 },
        { id: '0000018', title: 'Task 18', start: 1637061197, end: 1642677197 },
        { id: '0000019', title: 'Task 19', start: 1637925197, end: 1646305997 },
        { id: '0000020', title: 'Task 20', start: 1628334797, end: 1629889997 },
        { id: '0000021', title: 'Task 21', start: 1622891597, end: 1627643597 },
        { id: '0000022', title: 'Task 22', start: 1616238797, end: 1620731597 },
        { id: '0000023', title: 'Task 23', start: 1626693197, end: 1630149197 },
        { id: '0000024', title: 'Task 24', start: 1626174797, end: 1626952397 },
        { id: '0000025', title: 'Task 25', start: 1631013197, end: 1637493197 },
        { id: '0000026', title: 'Task 26', start: 1635937997, end: 1643886797 },
        { id: '0000027', title: 'Task 27', start: 1637665997, end: 1644059597 },
        { id: '0000028', title: 'Task 28', start: 1611400397, end: 1615547597 },
        { id: '0000029', title: 'Task 29', start: 1618053197, end: 1619176397 }
    ];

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
        
        // this.projectService.getAllTasksProjectGantt(this.projectId).subscribe({
        //     next: (tasks) => {
        //         this.items = tasks;
        //         console.log(tasks)
        //     },
        //     error: (response) => {
        //         console.log(response);
        //     }
        // });

        // this.projectService.getAllSubProjectsForProjectGantt(this.projectId).subscribe({
        //     next: (subprojects) => {

        //         const currentProjectGroupId = this.projectId ? this.projectId.toString() : '';
        //         const currentProjectGroupTitle = 'Project tasks';
                
        //         // Provera da li je trenutni projekat već prisutan u listi grupa
        //         const existingProjectGroup = subprojects.find(group => group.id === currentProjectGroupId);
        
        //         if (!existingProjectGroup) {
        //             // Dodavanje trenutnog projekta kao grupe samo ako već nije prisutan
        //             const currentProjectGroup: GanttGroup = {
        //                 id: currentProjectGroupId,
        //                 title: currentProjectGroupTitle
        //             };
        //             subprojects.unshift(currentProjectGroup);
        //         }
        
        //         this.groups = subprojects;

        //     },
        //     error: (response) => {
        //         console.log(response);
        //     }
        // });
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
    //   this.openAddTaskToLinkDialog(event.source.id,event.target.id)
    }

    openAddTaskToLinkDialog(first_task : number,second_task : number): void {
    const dialogRef = this.dialog.open(DeleteBlockedTaskDialogComponent, {
    data: { first_task: first_task, second_task : second_task }
    });
    
    dialogRef.afterClosed().subscribe(result => {

        if(result)
        {
        this.taskService.unblockTask(first_task,second_task).subscribe(
            {
            next: (result) => {
                this.toastr.success("Link between tasks succesfully removed")
                
                const taskToUpdate = this.items.find(item => item.id === first_task.toString());
                if (taskToUpdate) {
                    if (taskToUpdate.links) {
                        taskToUpdate.links = taskToUpdate.links.filter(linkId => linkId !== second_task.toString());
                    }
                    this.items = [...this.items,taskToUpdate]
                }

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
