import { Directive, HostBinding, HostListener, OnInit, Output,EventEmitter } from '@angular/core';
import { DroppableService } from '../../services/droppable.service';

@Directive({
  selector: '[appDropzone]'
})
export class DropzoneDirective implements OnInit{
  @HostBinding('class.dropzone-activated') activated = false;
  @HostBinding('class.dropzone-entered') entered = false;

  @Output() drop = new EventEmitter<PointerEvent>();

  constructor(private droppableService: DroppableService) { }

  ngOnInit(): void {
    this.droppableService.dragStart$.subscribe(() =>this.onDragStart());
    this.droppableService.dragEnd$.subscribe(event =>this.onDragEnd(event));
  }

  @HostListener('pointerenter') onPointerEnter() : void {
    if(!this.activated)
      return;
    this.entered = true;
  }

  @HostListener('pointerleave') onPointerLeave() : void {
    if(!this.activated)
      return;
    this.entered = false;
  }

  private onDragStart(): void {
    this.activated = true;
  }

  private onDragEnd(event: PointerEvent): void {
    if(this.entered){
      this.drop.emit(event);
    }
    this.activated = false;
    this.entered = false;
  }

}
