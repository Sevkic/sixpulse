
export interface taskStatus
{
  id: number;
  name: string;
}

export enum TaskStatus {
  PAST_DUE = 'PAST DUE',
  UPCOMING = 'UPCOMING',
  IN_PROGRESS = 'IN PROGRESS',
  UNSCHEDULED = "UNSCHEDULED",
}


