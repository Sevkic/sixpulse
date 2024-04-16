export class Project {
    id: number = 0;
    status: string = ""; 
    name: string = "";
    deadline: Date = new Date();
    description: string = "";
    startline: Date = new Date();
    leaders: Leader[] = [];
    parentId = -1;
 }
 
 export interface Leader {
    username : string,
    creatorId: number;
    profilePicture: string;
 }
 

export interface ProjectStatus
{
    id: number;
    name: string;
}

export interface ProjectEdit
{
    name: string;
    description: string;
    deadline: Date;
    startline: Date;
    parentId: number;
}

export interface ISubproject
{
    id: number;
    name: string;
}

export interface IAddProject
{
    title: string,
    description: string,
    attachments: [],
    members: [],
    startDate: Date,
    endDate: Date,
    subprojects: [],
    taskStatuses: []
}

export interface InvitedMember {
    id: number,
    projectRole: number
}