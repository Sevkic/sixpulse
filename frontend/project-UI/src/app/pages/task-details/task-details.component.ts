import { Component, OnInit, inject, numberAttribute } from '@angular/core';
import { TaskService } from '../../services/task.service';
import { Attachment, Comments, ITaskStatus, ITaskStatusFull, ITodo, Task, TaskDto, TaskMember } from '../../models/task.model';
import { ActivatedRoute } from '@angular/router';
import { formatDate } from '@angular/common';
import { LoadingService } from '../../services/loading.service';
import { ToastrService } from 'ngx-toastr';
import { NewTodoDialogComponent } from '../../components/dialogs/new-todo-dialog/new-todo-dialog.component';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon'
import { ProjectService } from '../../services/project.service';
import { Member } from '../../models/member.model';
import { AddMemberToTaskDialogComponent } from '../../components/dialogs/add-member-to-task-dialog/add-member-to-task-dialog.component';
import { AddBlockedByTaskDialogComponent } from '../../components/dialogs/add-blocked-by-task-dialog/add-blocked-by-task-dialog.component';
import { AddBlockingTaskDialogComponent } from '../../components/dialogs/add-blocking-task-dialog/add-blocking-task-dialog.component';
import { AddLinkedTaskDialogComponent } from '../../components/dialogs/add-linked-task-dialog/add-linked-task-dialog.component';
import { FileSystemDirectoryEntry, FileSystemFileEntry, NgxFileDropEntry } from 'ngx-file-drop';
import { EditTaskDialogComponent } from '../../components/dialogs/edit-task-dialog/edit-task-dialog.component';
import { AccordionModule } from 'primeng/accordion';

import { first, last } from 'rxjs';
import { IMainProject, Project } from '../../models/project.model';
import { User } from '../../models/user.model';
import { AuthService } from '../../services/auth.service';
import { response } from 'express';
import { ConfirmDeleteDialogComponent } from '../../components/dialogs/confirm-delete-dialog/confirm-delete-dialog.component';
import { ProjectRole } from '../../models/enums';

interface Assignee {
  userId: number;
  firstName: string;
  lastName: string;
  username: string;
  profilePhotoPath: string;
}

export enum TYPE {
  FINISH_TO_START = 1,
  FINISH_TO_FINISH = 2,
  START_TO_START = 3,
  START_TO_FINISH = 4
}

export interface Link {
  taskId: number,
  startTime: Date,
  endTime: Date,
  description: string,
  name: string,
  type: TYPE
}

@Component({
  selector: 'app-task-details',
  templateUrl: './task-details.component.html',
  styleUrl: './task-details.component.css'
})
export class TaskDetailsComponent implements OnInit {

  private taskService: TaskService = inject(TaskService);
  private projectService: ProjectService = inject(ProjectService);

  public task?: any | undefined;
  taskId: number = 0;

  public members: TaskMember[] = [];
  public priorities: number[] = [1, 2, 3];
  public todos: ITodo[] = [];
  public priority: number | undefined;
  public attachments: Attachment[] = [];
  public taskStatus: ITaskStatusFull[] = [];
  public status: { deleted: boolean; color: string; name: string; projectTaskStatusId: number; projectId: number } = {projectTaskStatusId: 0, name: "", projectId: 0, color: '#ffffff', deleted: false};

  public BlockingTasks: TaskDto[] = [];
  public BlockingBy: TaskDto[] = [];
  public LinkedTasks: TaskDto[] = [];

  public SecondStartToStart: Link[] = [];
  public SecondFinishToFinish: Link[] = [];
  public SecondStartToFinish: Link[] = [];
  public SecondFinishToStart: Link[] = [];

  public comments: Comments[] = [];
  public comment: string = "";
  public editedComment: string = "";
  public editCommentId: number | null = null;
  public commentFiles: File[] = [];
  public commentsAttachedFiles: { [key: number]: Attachment[] } = {};

  public FirstStartToStart : Link[] = [];
  public FirstFinishToFinish : Link[] = [];
  public FirstStartToFinish : Link[] = [];
  public FirstFinishToStart : Link[] = [];


  public FirstLinks : Link[] = [];
  public SecondLinks : Link[] = [];


  public mainProject: IMainProject = {id: 0, name: ""};

  userProjectRole: ProjectRole = ProjectRole.UNDEFINED;
  roleEnum = ProjectRole;

  public projectMembers: Member[];

  constructor(private route: ActivatedRoute,
    public dialog: MatDialog,
    private loadingService : LoadingService,
    private toastr: ToastrService,
    private authService: AuthService)
  {}

  public ngOnInit() {
    this.loadingService.showLoader();

    this.taskId = Number(this.route.snapshot.paramMap.get('id'));

    this.taskService.getTaskById(this.taskId).subscribe({
      next: (task) => {
        this.task = task;
        console.log("task: ", this.task);
        this.projectService.getProjectTaskStatus(this.task.projectId).subscribe(
          {
            next: (taskStatuses) => {
              this.taskStatus = taskStatuses;
              this.status = this.taskStatus[this.taskStatus.findIndex(s => s.projectTaskStatusId === this.task!.statusId)];
              console.log("taskStatus: ", taskStatuses);
              console.log("status: ", this.status);
            },
            error: (response) => {
              console.log(response);
            }
          }
        );
      },
      error: (error) => {
        this.loadingService.hideLoader();
        /*
        setTimeout(() => {
          this.toastr.error('Error while fetching data');
        }, 1000)
        */
      },
      complete: () => {
        this.loadingService.hideLoader();
      }
    })

    this.taskService.getTaskTodos(this.taskId).subscribe(
      {
        next: (todos) => {
          this.todos = todos;
        },
        error: (response) => {
          console.log(response);
        }
      }
    );

    this.taskService.getAllFilesForTask(this.taskId).subscribe(
      {
        next: (files) => {
          this.attachments = files;
        },
        error: (response) => {
          console.log(response);
        }
      }
    );

    this.taskService.getMembersOfTask(this.taskId).subscribe(
      {
        next: (members) => {
          this.members = members;
        },
        error: (response) => {
          console.log(response);
        }
      }
    );

    this.taskService.getTaskPriority(this.taskId).subscribe(
      {
        next: (priority) => {
          this.priority = priority;
        },
        error: (response) => {
          console.log(response);
        }
      }
    );

    this.taskService.getSecondsLinks(this.taskId).subscribe(
      {
        next: (links) => {
          this.SecondStartToStart = links.filter((link) => link.type == TYPE.START_TO_START)
          this.SecondFinishToFinish = links.filter((link) => link.type == TYPE.FINISH_TO_FINISH)
          this.SecondStartToFinish = links.filter((link) => link.type == TYPE.START_TO_FINISH)
          this.SecondFinishToStart = links.filter((link) => link.type == TYPE.FINISH_TO_START)
        },
        error: (response) => {
          console.log(response);
        }
      }
    );



    this.taskService.getFirstLinks(this.taskId).subscribe(
      {
        next: (links) => {
          this.FirstStartToStart = links.filter((link) => link.type == TYPE.START_TO_START)
          this.FirstFinishToFinish = links.filter((link) => link.type == TYPE.FINISH_TO_FINISH)
          this.FirstStartToFinish = links.filter((link) => link.type == TYPE.START_TO_FINISH)
          this.FirstFinishToStart = links.filter((link) => link.type == TYPE.FINISH_TO_START)
        },
        error: (response) => {
          console.log(response);
        }
      }
    );

    

    this.taskService.getTaskById(this.taskId).subscribe({
      next: (task) => {
        this.mainProject.id = task.parentProjectId;
        this.mainProject.name = task.parentProjectName;
        this.task = task;
        this.authService.getProjectRole(this.mainProject.id).subscribe(
          {
            next: (role) => {
              this.userProjectRole = role;
            },
            error: (error) => {
              console.log("Error fetching user project role!");
            }
          }
        )
        this.projectService.getProjectTaskStatus(this.mainProject.id).subscribe(
          {
            next: (taskStatuses) => {
              this.taskStatus = taskStatuses;

              console.log('MAIN PROJECT: ', this.mainProject);

              this.projectService.getAllProjectMembers(this.mainProject.id).subscribe(
                {
                  next: (members) => {
                    this.projectMembers = members;
                    
                    this.getTaskComments();
                  },
                  error: (response) => {
                    console.log(response);
                  }
                }
              );
            },
            error: (error) => {
              this.loadingService.hideLoader();
              /*
              setTimeout(() => {
                this.toastr.error('Error while fetching data');
              },1000)
              */
            },
            complete: () => {
              this.loadingService.hideLoader();
            }
        });
      }}
    );
  }

  getTaskComments() {
    this.taskService.getTaskComments(this.taskId).subscribe(
      {
        next: (comment) => {
          this.comments = comment;
          this.getAttachmentsForComments();
        },
        error: (response) => {
          console.log(response);
        }
      }
    );
  }

  ChangeTaskPriority(taskId: number | undefined, new_priority: number): void {
    if (taskId !== undefined) {
      this.taskService.setTaskPriority(taskId, new_priority).subscribe(
        {
          next: (response) => {
            this.priority = new_priority;
            this.toastr.success('Succesfully changed priority for task');
          },
          error: (err) => {
            // izbacuje gresku ali prolazi?
            this.toastr.error('Unsuccesfully changed priority for task');
            console.error('Error occurred while updating task priority:', err);
          }
        });
    }
  }

  changeTaskStatus(newStatusId: number) {
    if (this.task !== undefined) {
      this.taskService.setTaskStatus(this.taskId, newStatusId).subscribe({
        next: (response) => {

          console.log(this.taskStatus);
          console.log(newStatusId)

          const statusIndex = this.taskStatus.findIndex((item) => item.projectTaskStatusId == newStatusId)

          this.task.statusId = newStatusId;
          this.task.statusName = this.taskStatus[statusIndex].name
          this.task.statusColor = this.taskStatus[statusIndex].color
        },
        error: (err) =>
        {
          this.toastr.error('Unsuccesfully changed status for task');
          console.error('Error occurred while updating task status:', err);
        }
      });
    }
  }

  onTodoChecked(todoId: number, taskId: number | undefined): void {
    if (taskId !== undefined) {
      this.taskService.togleTodoStatus(todoId, taskId).subscribe(
        {
        next: (response) => {
          this.taskService.getTaskTodos(this.taskId).subscribe(
            {
              next: (todos) => {
                this.todos = todos;
              },
              error: (response) => {
                console.log(response);
              }
            }
          );
          this.toastr.success('Succesfully changed todo status');
        },
        error: (err) =>
        {
          this.toastr.error('Unsuccesfully changed todo status');
          console.error('Error occurred while updating task priority:', err);
        }
      });
    }
  }

  deleteTodo(todoId: number, taskId: number | undefined): void {
    let item = this.todos.find(a => a.id == todoId);

    const dialogRef = this.dialog.open(ConfirmDeleteDialogComponent, {
      data: {
        header: "Delete to-do",
        content: "Permanently delete to-do '"
          + item?.description +
          "'? This action cannot be undone."
      }
    });

    dialogRef.afterClosed().subscribe(confirm => {
      console.log(confirm);
      if(confirm)
      {
        if (taskId !== undefined)
        {
          this.taskService.deleteTodo(taskId, todoId).subscribe(
            {
            next: (response) => {
              this.taskService.getTaskTodos(this.taskId).subscribe(
                {
                  next: (todos) => {
                    this.todos = [];
                    this.todos = todos;
                  },
                  error: (response) => {
                    console.log(response);
                  }
                }
              );
              this.toastr.success('Succesfully deleted todo');
            },
            error: (err) =>
            {
              this.toastr.error('Unsuccesfully deleted todo');
              console.error('Error occurred while deleting todo:', err);
            }
          });
        }
      }
    });
  }

  openAddTodoDialog(): void {
    const dialogRef = this.dialog.open(NewTodoDialogComponent, {
      data: { taskId: this.taskId }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result && result.todo != '') {
        this.taskService.addTodoToTask(this.taskId, result.todo).subscribe({
          next: (response: any) => {
            
            this.taskService.getTaskTodos(this.taskId).subscribe(
              {
                next: (todos) => {
                  this.todos = [];
                  this.todos = todos;
                  this.toastr.success('Successfully added todo');
                },
                error: (response) => {
                  console.log(response);
                }
              }
            );
          },
          error: (error) => {
            this.toastr.error('Failed to add todo');
            console.error('Error occurred while adding todo:', error);
          }
        });
      }
    });
  }

  openAddMemberToTaskDialog(): void {
    let possible_members: TaskMember[] = [];
    if (this.task !== undefined) {
      this.projectService.getAllMembersForProject(this.mainProject.id).subscribe({
        next: (response: Member[]) => {
          response.forEach((member) =>
            possible_members.push({
              userId: member.userId,
              firstName: member.firstName,
              lastName: member.lastName,
              username: "",
              profilePhotoPath: member.profilePicture,
            })
          );
          console.log("PROJECT ID: ", this.task?.projectId);
          console.log("POSSIBLE MEMBERS BEFORE FILTER: ", possible_members);
          // Dobijanje svih mogućih usera koji se već ne nalaze na tasku
          possible_members = possible_members.filter((member) => {
            return this.members.findIndex(
              (existing_member) => existing_member.userId === member.userId
            ) === -1;
          });
  
          const dialogRef = this.dialog.open(AddMemberToTaskDialogComponent, {
            data: { members: possible_members },
          });
  
          dialogRef.afterClosed().subscribe((newMembers) => {
            console.log(newMembers);
            if (newMembers) {
              newMembers.forEach((newMember: number, index: number) => {
                this.taskService.addMemberToTask(newMember, this.taskId).subscribe({
                  next: (response: any) => {
                    console.log("Member ", index, ": ", newMember);
  
                    if (index == newMembers.length - 1) {
                      this.toastr.success('Successfully added member(s) to task');
                      console.log("KRAJ NIZA NEW MEMBERS");
  
                      this.taskService.getMembersOfTask(this.taskId).subscribe({
                        next: (members) => {
                          if (this.members.length == 0) {
                            this.members = members;
                            this.setResponsibleMember(this.members[0].userId + '');
                          } else {
                            this.members = members;
                          }
  
                          this.loadingService.hideLoader();
                        },
                        error: (response) => {
                          console.log(response);
                        },
                      });
                    }
                  },
                  error: (error) => {
                    this.toastr.error('Failed to user to task');
                    console.error('Error occurred while adding user to task:', error);
                  },
                });
              });
            } else {
              console.log("NO NEW MEMBERS");
            }
          });
        },
        error: (err) => {
          console.error('Error occurred while fetching all tasks for project id:', err);
        },
      });
    }
  }
  

  deleteMemberFromTask(memberId : number)
  {
    let member = this.members.find(m => m.userId == memberId);

    const dialogRef = this.dialog.open(ConfirmDeleteDialogComponent, {

      data: {
        header: "Delete assignee",
        content: "Delete assignee "
        + member?.firstName + ' ' + member?.lastName +
        " from this task?" }
    });

    dialogRef.afterClosed().subscribe(confirm => {
      console.log(confirm);
      if (confirm) {
        this.taskService.removeMemberFromTask(memberId, this.taskId).subscribe(
          {
          next: (response) => {


            this.taskService.getMembersOfTask(this.taskId).subscribe(
              {
                next: (member) => {
                  this.members = member;
                  if(memberId == this.task?.responsibleId)
                  {
                    if(this.members.length > 1)
                    {
                      this.setResponsibleMember(this.members[0].userId+'');
                    }
                    else
                    {
                      //this.setResponsibleMember(null+'');
                    }
                  }
                },
                error: (response) => {
                  console.log(response);
                }
              }
            );
            this.toastr.success('User Succesfully removed from task');
          },
          error: (err) =>
          {
            this.toastr.error('User unsuccesfully removed from task');
            console.error('Error occurred while deleting todo:', err);
          }
        });
      }
    });




  }

  deleteFirstLink(taskId: number, type: TYPE) {
    let item: Link;

    switch (type) {
      case TYPE.FINISH_TO_FINISH:
        item = this.FirstFinishToFinish.find(l => l.taskId == taskId)!;
        break;
      case TYPE.FINISH_TO_START:
        item = this.FirstFinishToStart.find(l => l.taskId == taskId)!;
        break;
      case TYPE.START_TO_FINISH:
        item = this.FirstStartToFinish.find(l => l.taskId == taskId)!;
        break;
      case TYPE.START_TO_START:
        item = this.FirstStartToStart.find(l => l.taskId == taskId)!;
        break;
    }

    const dialogRef = this.dialog.open(ConfirmDeleteDialogComponent, {
      data: {
        header: "Delete link",
        content: "Permanently delete link with task '"
        + item.name +
        "'? This action cannot be undone." }
    });

    dialogRef.afterClosed().subscribe(confirm => {
      console.log(confirm);
      if (confirm) {
        this.taskService.removeLinkBetweenTasks(this.taskId, taskId).subscribe(
          {
            next: (response) => {
              this.taskService.getFirstLinks(this.taskId).subscribe(
                {
                  next: (links) => {
                    this.FirstStartToStart = links.filter((link) => link.type == TYPE.START_TO_START)
                    this.FirstFinishToFinish = links.filter((link) => link.type == TYPE.FINISH_TO_FINISH)
                    this.FirstStartToFinish = links.filter((link) => link.type == TYPE.START_TO_FINISH)
                    this.FirstFinishToStart = links.filter((link) => link.type == TYPE.FINISH_TO_START)
                  },
                  error: (response) => {
                    console.log(response);
                  }
                }
              );
              this.toastr.success('Link Succesfully removed! by');
            },
            error: (err) => {
              this.toastr.error('Link unsuccesfully removed!');
              console.error('Error occurred while deleting link:', err);
            }
          });
      }
    });
  }

  deleteSecondLink(taskId: number, type: TYPE) {
    let item: Link;

    switch (type) {
      case TYPE.FINISH_TO_FINISH:
        item = this.SecondFinishToFinish.find(l => l.taskId == taskId)!;
        break;
      case TYPE.FINISH_TO_START:
        item = this.SecondFinishToStart.find(l => l.taskId == taskId)!;
        break;
      case TYPE.START_TO_FINISH:
        item = this.SecondStartToFinish.find(l => l.taskId == taskId)!;
        break;
      case TYPE.START_TO_START:
        item = this.SecondStartToStart.find(l => l.taskId == taskId)!;
        break;
    }

    const dialogRef = this.dialog.open(ConfirmDeleteDialogComponent, {
      data: {
        header: "Delete link",
        content: "Permanently delete link with task '"
          + item.name +
          "'? This action cannot be undone."
      }
    });

    dialogRef.afterClosed().subscribe(confirm => {
      console.log(confirm);
      if (confirm) {
        this.taskService.removeLinkBetweenTasks(taskId, this.taskId).subscribe(
          {
            next: (response) => {
              this.taskService.getSecondsLinks(this.taskId).subscribe(
                {
                  next: (links) => {
                    this.SecondStartToStart = links.filter((link) => link.type == TYPE.START_TO_START)
                    this.SecondFinishToFinish = links.filter((link) => link.type == TYPE.FINISH_TO_FINISH)
                    this.SecondStartToFinish = links.filter((link) => link.type == TYPE.START_TO_FINISH)
                    this.SecondFinishToStart = links.filter((link) => link.type == TYPE.FINISH_TO_START)
                },
                error: (response) => {
                  console.log(response);
                }
              }
            );
            this.toastr.success('Link Succesfully removed! by');
          },
          error: (err) =>
          {
            this.toastr.error('Link unsuccesfully removed!');
            console.error('Error occurred while deleting link:', err);
          }
        });
      }
    });
  }

  // TRUE = FIRST LINK ------ FALSE - SECOND LINK
  openAddTaskToLinkDialog(type: TYPE, flag: boolean): void {
  let possible_tasks: TaskDto[] = [];
  if (this.task !== undefined) {
    this.projectService.getAllTasksForProject(this.mainProject.id).subscribe({
      next: (response) => {
        // Uzimanje samo onih zadataka koji nisu u nizu linked
        possible_tasks = response.filter(task =>
          !this.SecondStartToStart.some(link => link.taskId == task.taskId) &&
          !this.SecondFinishToFinish.some(link => link.taskId == task.taskId) &&
          !this.SecondStartToFinish.some(link => link.taskId == task.taskId) &&
          !this.SecondFinishToStart.some(link => link.taskId == task.taskId) &&
          !this.FirstStartToStart.some(link => link.taskId == task.taskId) &&
          !this.FirstFinishToFinish.some(link => link.taskId == task.taskId) &&
          !this.FirstStartToFinish.some(link => link.taskId == task.taskId) &&
          !this.FirstFinishToStart.some(link => link.taskId == task.taskId)
        );

        // Izbacivanje trenutnog zadatka iz liste
        possible_tasks = possible_tasks.filter(task => task.taskId !== this.taskId);

        const dialogRef = this.dialog.open(AddLinkedTaskDialogComponent, {
          data: { possible_tasks: possible_tasks, projectStatuses: this.taskStatus }
        });

        dialogRef.afterClosed().subscribe(addedTasks => {
          if (addedTasks) {
            addedTasks.forEach((taskId: number, index: number) => {
              let firstId = taskId;
              let secondId = this.taskId;

              if (flag) {
                firstId = this.taskId;
                secondId = taskId;
              }

              this.taskService.makeLinkBetweenTasks(firstId, secondId, type).subscribe({
                next: (response: any) => {
                  if (index == addedTasks.length - 1) {
                    this.toastr.success('Successfully added dependency');
                    console.log("KRAJ NIZA ADDED TASKS");

                    this.taskService.getSecondsLinks(this.taskId).subscribe({
                      next: (links) => {
                        this.SecondStartToStart = links.filter(link => link.type == TYPE.START_TO_START);
                        this.SecondFinishToFinish = links.filter(link => link.type == TYPE.FINISH_TO_FINISH);
                        this.SecondStartToFinish = links.filter(link => link.type == TYPE.START_TO_FINISH);
                        this.SecondFinishToStart = links.filter(link => link.type == TYPE.FINISH_TO_START);
                      },
                      error: (response) => {
                        console.log(response);
                      }
                    });
                    this.taskService.getFirstLinks(this.taskId).subscribe({
                      next: (links) => {
                        this.FirstStartToStart = links.filter(link => link.type == TYPE.START_TO_START);
                        this.FirstFinishToFinish = links.filter(link => link.type == TYPE.FINISH_TO_FINISH);
                        this.FirstStartToFinish = links.filter(link => link.type == TYPE.START_TO_FINISH);
                        this.FirstFinishToStart = links.filter(link => link.type == TYPE.FINISH_TO_START);
                      },
                      error: (response) => {
                        console.log(response);
                      }
                    });
                  }
                },
                error: (error) => {
                  this.toastr.error('Failed to add linked task');
                  console.error('Error occurred while adding linked task:', error);
                }
              });
            });
          } else {
            console.log("NO NEW LINKED TASKS");
          }
        });
      },
      error: (err) => {
        console.error('Error occurred while fetching adding linked tasks:', err);
      }
    });
  }
}


  public dropped_files: NgxFileDropEntry[] = [];

  public dropped(dropped_files: NgxFileDropEntry[])
  {
    for (const droppedFile of dropped_files)
    {
      if (droppedFile.fileEntry.isFile)
      {
        const fileEntry = droppedFile.fileEntry as FileSystemFileEntry;
        fileEntry.file((file: File) =>
        {
          console.log(droppedFile.relativePath, file);
          this.dropped_files.push(droppedFile);
          this.uploadFile(file)
        });
      }
      else
      {
        const fileEntry = droppedFile.fileEntry as FileSystemDirectoryEntry;
        console.log(droppedFile.relativePath, fileEntry);
      }
    }
  }

  uploadFile(file: File) {
    this.taskService.uploadTaskFile(this.taskId, file).subscribe(
      response => {
        this.taskService.getAllFilesForTask(this.taskId).subscribe(
          {
            next: (files) => {
              this.attachments = files;
            },
            error: (response) => {
              console.log(response);
            }
          }
        );

        this.toastr.success('File succesfully uploaded');
      },
      error => {
        console.error('File succesfully uploaded', error);
        this.toastr.error('File succesfully uploaded');
      }
    );
  }

  public fileOver(event: Event) {
    console.log(event);
  }

  public fileLeave(event: Event) {
    console.log(event);
  }

  public removeFile(attachmentId: number) {
    let item = this.attachments.find(a => a.attachmentId == attachmentId);

    const dialogRef = this.dialog.open(ConfirmDeleteDialogComponent, {
      data: {
        header: "Delete attachment",
        content: "Permanently delete attachment '"
        + item?.url.substring(item.url.lastIndexOf('\\') + 1) +
        "'? This action cannot be undone." }
    });

    dialogRef.afterClosed().subscribe(confirm => {
      console.log(confirm);
      if (confirm) {
        console.log(attachmentId)
        this.taskService.deleteAttachment(attachmentId).subscribe(
          response => {
            this.toastr.success('File succesfully deleted');
            this.taskService.getAllFilesForTask(this.taskId).subscribe(
              {
                next: (files) => {
                  this.attachments = files;
                },
                error: (response) => {
                  console.log(response);
                }
              }
            );
          }
        )
      }
    });


  }

  openFileInNewTab(id: number) {
    const newTab = window.open(`http://localhost:5002/api/Attachment/${id}`, '_blank');
    if (newTab) {
      newTab.focus();
    } else {
      alert('Pop-up blockers might prevent opening the file in a new tab.');
    }
  }


  formatStartDate(date: Date | undefined): string {
    return date ? formatDate(date, 'yyyy-MM-dd', 'en-US') : '';
  }

  formatEndDate(date: Date | undefined): string {
    return date ? formatDate(date, 'yyyy-MM-dd', 'en-US') : '';
  }

  formatDate(date: Date | undefined): string {
    return date ? formatDate(date, "MMMM dd, yyyy HH:mm", 'en-US') : '';
  }

  getCompletionPercentage(): string {
    if (!this.todos || this.todos.length === 0) {
      return "0%";
    }

    const completedTodos = this.todos.filter(todo => todo.checked).length;
    const totalTodos = this.todos.length;
    const completionPercentage = (completedTodos / totalTodos) * 100;

    return completionPercentage.toFixed(2) + "%";
  }

  getStatusBarColor(): string {
    const percentage = parseFloat(this.getCompletionPercentage().replace('%', ''));
    if (percentage < 20) {
      return '#DC143C';
    } else if (percentage < 70) {
      return 'orange';
    } else {
      return '#7FFF00';
    }
  }

  isResponsible(userId: number): boolean {
    return this.task?.responsibleId === userId;
}

  getImageUrl(priority: number): string {
    switch (priority) {
        case 1:
            return '../../assets/images/high-priority.svg';
        case 2:
          return '../../assets/images/medium-priority.svg';
        case 3:
          return '../../assets/images/low-priority.svg';
        //case 4:
        //  return '../../assets/images/priority-very low.png';
        default:
          return "";


    }
  }
  openTaskToANewTab(taskId : number)
  {
    console.log(`/projects/project/${this.mainProject.id}/tasks/task/${taskId}/details`);
    window.open(`/projects/project/${this.mainProject.id}/tasks/task/${taskId}/details`, '_blank');
  }

  openEditTaskDialog(): void {
    const dialogRef = this.dialog.open(EditTaskDialogComponent, {
      data: this.task
    });


    dialogRef.afterClosed().subscribe(result => {
      this.taskService.getTaskById(this.taskId).subscribe(
        {
          next: (task) => {
            this.task = task;
          },
          error: (response) => {
            console.log(response);
          },
        });
    });
  }

  public setResponsibleMember(userIdString: string) {
    let userId = parseInt(userIdString);

    this.taskService.updateResponsibleAssignee(this.taskId, userId).subscribe(
      {
        next: (response) => {
          console.log("Successful update of responsible assignee!!!");
          this.task!.responsibleId = userId;
          this.members = this.members.slice();
        },
        error: (response) => {
          console.log("Unsuccessful update of responsible assignee.");
        }
      }
    );
  }

  public getUsername(id: number): string {
    if(id)
    {
      const user = this.projectMembers.filter(user => user.userId == id);
      return user && user[0] ? user[0].firstName + " " + user[0].lastName : "";
    }
    
    return "";
  }

  public getUserId() {
    const token = this.authService.getAuthToken();
    if (token) {
      const decodedToken = this.authService.decodeToken(token);
      if (decodedToken && decodedToken.nameid) {
        return decodedToken.nameid;
      }
    }

    return null;
  }

  public addComment() {
    if (this.comment.trim() == "") {
      this.toastr.error("Cannot save empty comment");
      return;
    }
    this.taskService.addTaskComment(this.taskId, this.comment).subscribe(
      {
        next: (response) => {
          if(this.commentFiles.length > 0)
          {
            this.uploadCommentFiles(response.commentId);
          }
          else
          {
            this.getTaskComments();
          }
          
          this.comment = "";
          this.commentFiles = [];
        },
        error: (reponse) => {
          console.log("Could not add comment");
        }
      }
    );
  }

  public deleteComment(commentId: number) {
    this.taskService.deleteComment(commentId).subscribe({
      next: (response) => {
        this.getTaskComments();
      },
      error: (response) => {
        console.log("Unsuccessful");
      }
    });
  }

  openEditCommentModal(comment: Comments) {
    this.editCommentId = comment.commentId;
    this.editedComment = comment.description;
  }

  editComment(comment: Comments) {
    this.taskService.editComment(comment.commentId, comment.taskId, this.editedComment).subscribe({
      next: (response) => {
        this.editCommentId = null;
        this.editedComment = "";
        this.getTaskComments();
      },
      error: (response) => {
        console.log("Could not edit comment");
      }
    });
  }

  onFileSelected(event: any) {
    this.commentFiles = [];
    const files: FileList = event.target.files;
    if (files) {
      let fs: File[] = [];
      for (let i = 0; i < files.length; i++) {
        if (files.item(i)) {
          fs.push(files.item(i)!);
        }
      }
      this.commentFiles = fs;
    }
  }

  deleteCommentFile(file: File) {
    const index = this.commentFiles.indexOf(file);
    if (index !== -1) {
      this.commentFiles.splice(index, 1);
    }
  }

  uploadCommentFiles(commentId: number) {
    for (let i = 0; i < this.commentFiles.length; i++) {
      this.taskService.uploadCommentFile(commentId, this.commentFiles[i]).subscribe(
        {
          next: (response) => {
            if(i + 1 == this.commentFiles.length)
            {
              this.getTaskComments();
            }
          },
          error: (response) => {
            console.log("Could not add file to comment");
          }
        }
      );
    }
  }

  getAttachmentsForComments() {
    this.commentsAttachedFiles = [];
    for (let i = 0; i < this.comments.length; i++) {
      const commentId = this.comments[i].commentId;
      this.taskService.getFilesForComment(commentId).subscribe({
        next: (response) => {
          this.commentsAttachedFiles[commentId] = response;
        },
        error: (response) => {
          console.log("Could not get attachments for comment");
        }
      });
    }
  }
}
