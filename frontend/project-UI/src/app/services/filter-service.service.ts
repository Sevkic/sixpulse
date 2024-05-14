import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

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
  private filters = new BehaviorSubject<TaskFilter | null>(null);

  setFilters(data: TaskFilter) {
    this.filters.next(data);
  }

  getFilters(): Observable<TaskFilter | null> {
    return this.filters.asObservable();
  }

  constructor() { }
}
