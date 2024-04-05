import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DraggableDirective } from './draggable.directive';
import { DraggableHelperDirective } from './draggable-helper.directive';
import { OverlayModule } from '@angular/cdk/overlay';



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
    CommonModule,
    OverlayModule
  ]
})
export class DraggableModule { }
