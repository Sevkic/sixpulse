import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DraggableDirective } from './draggable.directive';
import { DraggableHelperDirective } from './draggable-helper.directive';
import { OverlayModule } from '@angular/cdk/overlay';
import { DroppableDirective } from './droppable.directive';
import { DropzoneDirective } from './dropzone.directive';
import { DroppableService } from '../../services/droppable.service';



@NgModule({
  declarations: [
    DraggableDirective,
    DraggableHelperDirective,
    DroppableDirective,
    DropzoneDirective
  ],
  exports: [
    DraggableDirective,
    DraggableHelperDirective,
    DroppableDirective,
    DropzoneDirective
  ],
  imports: [
    CommonModule,
    OverlayModule
  ],
  providers: [
    DroppableService
  ]
})
export class DraggableModule { }
