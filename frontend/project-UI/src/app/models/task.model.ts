export class Task{
    taskId: number = 0;
    parentId: number = 0;
    taskName: string = "";
    deadline: Date = new Date();
    status: string = "";
    //owner: number = 0;
}