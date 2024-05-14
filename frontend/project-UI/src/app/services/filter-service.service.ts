import { Injectable } from '@angular/core';

export interface TaskFilter{
    title: string,
    startTime: Date,
    endTime : Date,
    priority : number
    assigneeId : number
    subprojectId : number
    statusId: number
}

@Injectable({
  providedIn: 'root'
})
export class FilterServiceService {
  private data: TaskFilter;

  setData(data: TaskFilter) {
    this.data = data;
  }

  getData() {
    return this.data;
  }

  constructor() { }
}
