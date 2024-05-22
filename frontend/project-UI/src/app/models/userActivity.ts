export interface UserActivity {
  id: number;
  text: string;
  created: string;
  createdBy: string;
  userId: number;
  projectId: number;
  taskId: number;
  profilePictureUrl: string;
  date: Date;
  activityType: ActivityType;
}

export enum ActivityType {
  Comment ,
  AddToProject ,
  AssignTask ,
  ChangeTaskStatus ,
  ChangeProjectStatus ,
}
