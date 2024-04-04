import { Directive, HostBinding, HostListener, Output } from '@angular/core';
import { EventEmitter } from '@angular/core';

@Directive({
  selector: '[appDraggable]'
})
export class DraggableDirective {

  private dragging = false;

  @HostBinding('class.draggable') draggable = true;

  @Output() dragStart = new EventEmitter<PointerEvent>();
  @Output() dragMove = new EventEmitter<PointerEvent>();
  @Output() dragEnd = new EventEmitter<PointerEvent>();

  @HostListener('pointerdown', ['$event']) 
  onPointerDown(event: PointerEvent) : void{
    this.dragging = true;
    this.dragStart.emit(event);
  }

  @HostListener('pointermove', ['$event']) 
  onPointerMove(event: PointerEvent) : void{
    if(!this.dragging)
      return;

      this.dragMove.emit(event);
  }

  @HostListener('pointerup', ['$event']) 
  onPointerUp(event: PointerEvent) : void{
    if(!this.dragging)
      return;

    this.dragging=false;
    this.dragEnd.emit(event);
  }

}
