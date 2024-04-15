export class Project {
    id: number = 0;
    status: string = ""; 
    name: string = "";
    deadline: Date = new Date();
    description: string = "";
    startline: Date = new Date();
    leaders: Leader[] = [];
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
}

export interface ISubproject
{
    id: number;
    name: string;
}