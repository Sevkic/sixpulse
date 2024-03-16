export class Task{
    parentProjectId: number = 0;
    taskId: number = 0;
    name: string = "taskName";
    priority: Priority = Priority.very_low;
    status: Status = Status.past_due;
    process: number = 0;
    type: Type = Type.task;
    Due: number = 0;
    //Assignees ?
}
enum Priority{
    very_low,
    low,
    medium,
    high,
    very_high
}
enum Status{
    past_due,
    in_progress,
    on_hold,
    done
}
enum Type{
    task,
    milestone
}