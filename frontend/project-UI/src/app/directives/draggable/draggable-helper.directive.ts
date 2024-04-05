import { Directive, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appDraggableHelper]',
  exportAs: 'appDraggableHelper'
})
export class DraggableHelperDirective {

  constructor(private templateRef: TemplateRef<any>,
              private viewContainerRef: ViewContainerRef) { }

  onDragStart(): void{
    //render the helper
    this.viewContainerRef.createEmbeddedView(this.templateRef);
  }

  onDragEnd(): void{
    //remove the helper
    this.viewContainerRef.clear();
  }

}
