export class Project {
    /*
    projectId: number = 0;
    status: string = "";
    name: string = "Test project";
    startDate: Date = new Date();
    endDate: Date = new Date();
    description: string = "";
    status: number = 1;
    */
   id: number = 0;
   status: string = ""; //zbog strane projects, ali je na strani projectDetails uradjeno drugacije (dovlaci se posebno status)
   name: string = "";
   deadline: Date = new Date();
   description: string = "";
   startline: Date = new Date();
   leaders = [];
   parentId = -1;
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