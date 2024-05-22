import { ISubproject } from "./project.model";
import { User } from "./user.model";

export class TaskBoard {
    taskId: number = 0;
    parentId: number = 0;
    taskName: string = "";
    deadline: Date = new Date();
    status: string = "";
}

export class Task {
    taskId: number = 0;
    name: string = "taskName";
    description: string = "taskDescription";
    startTime: Date = new Date();
    endTime: Date = new Date();

    parentProjectId: number = 0;
    priority: Priority = Priority.very_low;
    status: Status = Status.past_due;
    process: number = 0;
    responsibleId: number = 0;
    type: Type = Type.task;
    due: number = 0;
    projectTitle: string = "";

    //Assignees ?

    constructor(parentProjectId: number, taskId: number, name: string, priority: Priority, status: Status, process: number, type: Type, due: number) {
        this.parentProjectId = parentProjectId;
        this.taskId = taskId;
        this.name = name;
        this.priority = priority;
        this.status = status;
        this.process = process;
        this.type = type;
        this.due = due;
    }
}
export enum Priority {
    very_low = 'very_low',
    low = 'low',
    medium = 'medium',
    high = 'high',
    very_high = 'very_high'
}
export enum Status {
    past_due = 'past_due',
    in_progress = 'in_progress',
    on_hold = 'on_hold',
    done = 'done'
}
export enum Type {
    task = 'task',
    milestone = 'milestone'
}

export interface TaskDto {
    isVisible?: boolean;
    taskId: number,
    startTime: Date,
    endTime: Date,
    priority: number,
    points: number,
    name: string,
    projectId: number,
    statusId: number,
    description: string,
    responsibleId: number,
    dueTime: number,
    process: number,
    projectTitle : string
}

export interface ITaskDto {
    isVisible?: boolean;
    taskId : number,
    startTime : Date,
    endTime : Date,
    priority : number,
    points: number,
    name: string,
    projectId: number,
    statusId: number,
    description: string,
    responsibleId: number,
    dueTime: number,
    process: number,
    projectTitle : string,
    assignees: User[]
}

export interface ITask {
    //taskId: number;
    //name: string;
    id: number;
    title: string;
    description: string;
    todos: string[];
    attachments: string[];
    assignees: number[];
    responsible: number;
    startDate: string;
    endDate: string;
    points: number;
    priority: number;
    subproject: number;
    dependsOn: number[];
    dependentTasks: number[];
    linkedTasks: number[];
}

export interface Attachment {
    attachmentId: number,
    url: string
}

export interface TaskMember {
    userId: number,
    firstName: string,
    lastName: string,
    username: string,
    profilePhotoPath: string
}

export interface ITodo {
    id: number;
    description: string;
    checked: boolean;
}

export interface ITaskStatus {
    id: number,
    name: string,
    isDefault: boolean,
    color: string,
    deleted: boolean

}

export interface ITaskStatusFull
{
    projectTaskStatusId: number,
    projectId: number,
    name: string,
    color: string,
    deleted: boolean,
    taskStatusName: string,
    taskColor: string,
}

export interface IProjectTaskStatus {
    projectId: number,
    taskStatusName: string,
    taskColor: string
}

export interface ITaskEdit {
    name: string;
    description: string;
    deadline: Date;
    startline: Date;
}

export interface ISubprojectTasks {
    subproject: ISubproject;
    tasks: ITaskDto[];
}

export interface ITaskPriority {
    id: number;
    name: string;
    color: string;
}

export interface Comments {
    commentId: number;
    description: string;
    startTime: Date;
    userId: number;
    taskId: number;
}

export interface UserTasksDto {
    isVisible?: boolean;
    taskId : number,
    startTime : Date,
    endTime : Date,
    priority : number,
    points: number,
    name: string,
    projectId: number,
    statusId: number,
    description: string,
    responsibleId: number,
    dueTime: number,
    process: number,
    projectTitle : string,
    parentProject: {
        id: number,
        name: string
    }
}
/* all parentProject properties
"id": 1,
"parent": null,
"status": null,
"name": "Developing a Mobile Task Management Application",
"description": "Project 1 description",
"deadline": "2024-06-15T00:26:53.570121",
"startline": "2024-12-02T00:26:53.57332",
"projectTaskStatuses": null,
"deleted": false
*/
