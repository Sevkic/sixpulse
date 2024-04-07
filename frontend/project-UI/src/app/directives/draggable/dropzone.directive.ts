import { Directive, HostBinding, HostListener, OnInit } from '@angular/core';
import { DroppableService } from '../../services/droppable.service';

@Directive({
  selector: '[appDropzone]'
})
export class DropzoneDirective implements OnInit{
  @HostBinding('class.dropzone-activated') activated = false;
  @HostBinding('class.dropzone-entered') entered = false;

  constructor(private droppableService: DroppableService) { }

  ngOnInit(): void {
    this.droppableService.dragStart$.subscribe(() =>this.onDragStart());
    this.droppableService.dragEnd$.subscribe(() =>this.onDragEnd());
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

  private onDragEnd(): void {
    this.activated = false;
  }

}
