import { Directive, HostBinding, OnInit } from '@angular/core';
import { DroppableService } from '../../services/droppable.service';

@Directive({
  selector: '[appDropzone]'
})
export class DropzoneDirective implements OnInit{
  @HostBinding('class.dropzone-activated')activated = false;

  constructor(private droppableService: DroppableService) { }

  ngOnInit(): void {
    this.droppableService.dragStart$.subscribe(() =>this.onDragStart());
    this.droppableService.dragEnd$.subscribe(() =>this.onDragEnd());
  }

  private onDragStart(): void {
    this.activated = true;
  }

  private onDragEnd(): void {
    this.activated = false;
  }

}
