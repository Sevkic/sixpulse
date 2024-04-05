import { ContentChild, Directive, ElementRef, HostBinding, HostListener, Input, Output, TemplateRef, ViewContainerRef } from '@angular/core';
import { EventEmitter } from '@angular/core';
import { DraggableHelperDirective } from './draggable-helper.directive';

@Directive({
  selector: '[appDraggable]'
})
export class DraggableDirective {

  //private dragging = false;

  @HostBinding('class.draggable') draggable = true;
  @HostBinding('attr.touch-action') touchAction = 'none';

  @Output() dragStart = new EventEmitter<PointerEvent>();
  @Output() dragMove = new EventEmitter<PointerEvent>();
  @Output() dragEnd = new EventEmitter<PointerEvent>();

  @HostBinding('class.dragging') dragging = false;

  constructor(public element: ElementRef) {}

  //@ContentChild(DraggableHelperDirective) helper!: DraggableHelperDirective;


  @HostListener('pointerdown', ['$event']) 
  onPointerDown(event: PointerEvent) : void{
    this.dragging = true;
    this.dragStart.emit(event);

    //this.helper.onDragStart();
  }

  @HostListener('document:pointermove', ['$event']) 
  onPointerMove(event: PointerEvent) : void{
    if(!this.dragging)
      {return;}

      this.dragMove.emit(event);
  }

  @HostListener('document:pointerup', ['$event']) 
  onPointerUp(event: PointerEvent) : void{
    if(!this.dragging)
      {return;}

    this.dragging=false;
    this.dragEnd.emit(event);

    //this.helper.onDragEnd();
  }

}
