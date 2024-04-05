import { Directive, OnDestroy, OnInit, TemplateRef, ViewContainerRef } from '@angular/core';
import { DraggableDirective } from './draggable.directive';
import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import { TemplatePortal } from '@angular/cdk/portal';

@Directive({
  selector: '[appDraggableHelper]',
  exportAs: 'appDraggableHelper'
})
export class DraggableHelperDirective implements OnInit,OnDestroy {
  private overlayRef!: OverlayRef;

  constructor(private draggable: DraggableDirective,
              private templateRef: TemplateRef<any>,
              private viewContainerRef: ViewContainerRef,
              private overlay: Overlay) { }
  
  ngOnInit(): void {
    this.draggable.dragStart.subscribe(() =>this.onDragStart());
    this.draggable.dragMove.subscribe(() => this.onDragMove());
    this.draggable.dragEnd.subscribe(() =>this.onDragEnd());
  
    //create an overlay
    this.overlayRef = this.overlay.create();
  }
  ngOnDestroy(): void {
    this.overlayRef.dispose();
  }

  private onDragStart(): void{
    //render the helper
    this.overlayRef.attach(new TemplatePortal(this.templateRef,this.viewContainerRef));
    
    //this.viewContainerRef.createEmbeddedView(this.templateRef);
  }
  
  private onDragMove(): void{
    //remove the helper
    //this.viewContainerRef.clear();
  }

  private onDragEnd(): void{
    //remove the helper
    //this.viewContainerRef.clear();
    this.overlayRef.detach();
  }


}
