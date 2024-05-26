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

export interface NewProjectReturn
{
    id: number;
    name: string;
    description: string | null;
    deadline: Date | null;
    startline: Date | null;
    status: number;
}

export interface ISubproject
{
    id: number;
    name: string;
}

export interface IAddProject
{
    name: string | null,
    description: any,
    startline: any,
    deadline: any,
    statusId: number
    parentId: number;
}

export interface InvitedMember {
    id: number,
    projectRole: number
}

export interface IMainProject
{
    id: number;
    name: string;
}

export interface IProject
{
    id: number;
    parent: null;
    status: null;
    name: string;
    description: string;
    deadline: Date;
    startline: Date;
    projectTaskStatuses: [];
    deleted: boolean;
}