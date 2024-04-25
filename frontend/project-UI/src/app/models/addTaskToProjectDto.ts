export interface AddTaskToProjectDto {
  startTime?: Date | null;
  endTime?: Date | null;
  priority?: number | null;
  points?: number | null;
  title: string;
  projectId?: number | null;
  statusId?: number | null;
  description?: string | null;
  responsibleId?: number | null;
  assignees?: number[] | null;
  toDos?: string[] | null;
  urls?: string[] | null;
  blockedBy?: number[] | null;
  blocking?: number[] | null;
  linked?: number[] | null;
  subproject?: number | null;
}
