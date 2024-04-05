import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DraggableDirective } from './draggable.directive';
import { DraggableHelperDirective } from './draggable-helper.directive';



@NgModule({
  declarations: [
    DraggableDirective,
    DraggableHelperDirective
  ],
  exports: [
    DraggableDirective,
    DraggableHelperDirective
  ],
  imports: [
    CommonModule
  ]
})
export class DraggableModule { }
