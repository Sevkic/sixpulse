import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DroppableService {
  dragStart$!: Observable<PointerEvent>;
  dragEnd$!: Observable<PointerEvent>;

  private dragStartSubject = new Subject<PointerEvent>();
  private dragEndSubject = new Subject<PointerEvent>();

  constructor() { 
    this.dragStart$ = this.dragStartSubject.asObservable();
    this.dragEnd$ = this.dragEndSubject.asObservable();
  }
  
  onDragStart(event: PointerEvent) {
    //put additional logic?
    this.dragStartSubject.next(event);
  }

  onDragEnd(event: PointerEvent) {
    //put additional logic?
    this.dragEndSubject.next(event);
  }
}
