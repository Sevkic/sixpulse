import {
  CdkFixedSizeVirtualScroll,
  CdkScrollable,
  CdkScrollableModule,
  CdkVirtualForOf,
  CdkVirtualScrollViewport,
  ScrollDispatcher,
  ScrollingModule,
  ViewportRuler
} from "./chunk-QLZSAAFH.js";
import {
  SelectionModel
} from "./chunk-XD6SYRYR.js";
import {
  isFakeMousedownFromScreenReader,
  isFakeTouchstartFromScreenReader
} from "./chunk-GUGBEEYA.js";
import {
  Directionality,
  _getEventTarget,
  _getShadowRoot,
  coerceArray,
  coerceBooleanProperty,
  coerceCssPixelValue,
  coerceElement,
  coerceNumberProperty,
  normalizePassiveListenerOptions
} from "./chunk-4CNYRDVZ.js";
import {
  CommonModule,
  DOCUMENT,
  NgClass,
  NgForOf,
  NgIf,
  NgStyle,
  NgTemplateOutlet,
  isPlatformServer
} from "./chunk-ETLAXUSK.js";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ContentChild,
  ContentChildren,
  Directive,
  ElementRef,
  EventEmitter,
  HostBinding,
  HostListener,
  Inject,
  Injectable,
  InjectionToken,
  Input,
  InputFlags,
  NgModule,
  NgZone,
  Optional,
  Output,
  PLATFORM_ID,
  Pipe,
  Self,
  SkipSelf,
  TemplateRef,
  ViewChild,
  ViewChildren,
  ViewContainerRef,
  booleanAttribute,
  forwardRef,
  inject,
  setClassMetadata,
  ɵɵInheritDefinitionFeature,
  ɵɵInputTransformsFeature,
  ɵɵNgOnChangesFeature,
  ɵɵProvidersFeature,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵcontentQuery,
  ɵɵdefineComponent,
  ɵɵdefineDirective,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdefinePipe,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainer,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinject,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵpureFunction3,
  ɵɵpureFunction4,
  ɵɵqueryRefresh,
  ɵɵreference,
  ɵɵresetView,
  ɵɵresolveWindow,
  ɵɵrestoreView,
  ɵɵsanitizeStyle,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuery
} from "./chunk-BNEDG3KF.js";
import {
  animationFrameScheduler,
  fromEvent,
  merge
} from "./chunk-NAWPLQKK.js";
import "./chunk-A6N77VFL.js";
import {
  BehaviorSubject,
  EMPTY,
  Observable,
  Subject,
  Subscription,
  __decorate,
  __param,
  auditTime,
  debounceTime,
  filter,
  finalize,
  from,
  interval,
  map,
  pairwise,
  skip,
  startWith,
  switchMap,
  take,
  takeUntil,
  tap
} from "./chunk-G7AF22TX.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-PZQZAEDH.js";

// node_modules/@angular/cdk/fesm2022/drag-drop.mjs
function extendStyles(dest, source, importantProperties2) {
  for (let key in source) {
    if (source.hasOwnProperty(key)) {
      const value = source[key];
      if (value) {
        dest.setProperty(key, value, importantProperties2?.has(key) ? "important" : "");
      } else {
        dest.removeProperty(key);
      }
    }
  }
  return dest;
}
function toggleNativeDragInteractions(element, enable) {
  const userSelect = enable ? "" : "none";
  extendStyles(element.style, {
    "touch-action": enable ? "" : "none",
    "-webkit-user-drag": enable ? "" : "none",
    "-webkit-tap-highlight-color": enable ? "" : "transparent",
    "user-select": userSelect,
    "-ms-user-select": userSelect,
    "-webkit-user-select": userSelect,
    "-moz-user-select": userSelect
  });
}
function toggleVisibility(element, enable, importantProperties2) {
  extendStyles(element.style, {
    position: enable ? "" : "fixed",
    top: enable ? "" : "0",
    opacity: enable ? "" : "0",
    left: enable ? "" : "-999em"
  }, importantProperties2);
}
function combineTransforms(transform, initialTransform) {
  return initialTransform && initialTransform != "none" ? transform + " " + initialTransform : transform;
}
function matchElementSize(target, sourceRect) {
  target.style.width = `${sourceRect.width}px`;
  target.style.height = `${sourceRect.height}px`;
  target.style.transform = getTransform(sourceRect.left, sourceRect.top);
}
function getTransform(x, y) {
  return `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0)`;
}
function getMutableClientRect(element) {
  const rect = element.getBoundingClientRect();
  return {
    top: rect.top,
    right: rect.right,
    bottom: rect.bottom,
    left: rect.left,
    width: rect.width,
    height: rect.height,
    x: rect.x,
    y: rect.y
  };
}
function isInsideClientRect(clientRect, x, y) {
  const {
    top,
    bottom,
    left,
    right
  } = clientRect;
  return y >= top && y <= bottom && x >= left && x <= right;
}
function adjustDomRect(domRect, top, left) {
  domRect.top += top;
  domRect.bottom = domRect.top + domRect.height;
  domRect.left += left;
  domRect.right = domRect.left + domRect.width;
}
function isPointerNearDomRect(rect, threshold, pointerX, pointerY) {
  const {
    top,
    right,
    bottom,
    left,
    width,
    height
  } = rect;
  const xThreshold = width * threshold;
  const yThreshold = height * threshold;
  return pointerY > top - yThreshold && pointerY < bottom + yThreshold && pointerX > left - xThreshold && pointerX < right + xThreshold;
}
var ParentPositionTracker = class {
  constructor(_document) {
    this._document = _document;
    this.positions = /* @__PURE__ */ new Map();
  }
  /** Clears the cached positions. */
  clear() {
    this.positions.clear();
  }
  /** Caches the positions. Should be called at the beginning of a drag sequence. */
  cache(elements) {
    this.clear();
    this.positions.set(this._document, {
      scrollPosition: this.getViewportScrollPosition()
    });
    elements.forEach((element) => {
      this.positions.set(element, {
        scrollPosition: {
          top: element.scrollTop,
          left: element.scrollLeft
        },
        clientRect: getMutableClientRect(element)
      });
    });
  }
  /** Handles scrolling while a drag is taking place. */
  handleScroll(event) {
    const target = _getEventTarget(event);
    const cachedPosition = this.positions.get(target);
    if (!cachedPosition) {
      return null;
    }
    const scrollPosition = cachedPosition.scrollPosition;
    let newTop;
    let newLeft;
    if (target === this._document) {
      const viewportScrollPosition = this.getViewportScrollPosition();
      newTop = viewportScrollPosition.top;
      newLeft = viewportScrollPosition.left;
    } else {
      newTop = target.scrollTop;
      newLeft = target.scrollLeft;
    }
    const topDifference = scrollPosition.top - newTop;
    const leftDifference = scrollPosition.left - newLeft;
    this.positions.forEach((position, node) => {
      if (position.clientRect && target !== node && target.contains(node)) {
        adjustDomRect(position.clientRect, topDifference, leftDifference);
      }
    });
    scrollPosition.top = newTop;
    scrollPosition.left = newLeft;
    return {
      top: topDifference,
      left: leftDifference
    };
  }
  /**
   * Gets the scroll position of the viewport. Note that we use the scrollX and scrollY directly,
   * instead of going through the `ViewportRuler`, because the first value the ruler looks at is
   * the top/left offset of the `document.documentElement` which works for most cases, but breaks
   * if the element is offset by something like the `BlockScrollStrategy`.
   */
  getViewportScrollPosition() {
    return {
      top: window.scrollY,
      left: window.scrollX
    };
  }
};
function deepCloneNode(node) {
  const clone = node.cloneNode(true);
  const descendantsWithId = clone.querySelectorAll("[id]");
  const nodeName = node.nodeName.toLowerCase();
  clone.removeAttribute("id");
  for (let i = 0; i < descendantsWithId.length; i++) {
    descendantsWithId[i].removeAttribute("id");
  }
  if (nodeName === "canvas") {
    transferCanvasData(node, clone);
  } else if (nodeName === "input" || nodeName === "select" || nodeName === "textarea") {
    transferInputData(node, clone);
  }
  transferData("canvas", node, clone, transferCanvasData);
  transferData("input, textarea, select", node, clone, transferInputData);
  return clone;
}
function transferData(selector, node, clone, callback) {
  const descendantElements = node.querySelectorAll(selector);
  if (descendantElements.length) {
    const cloneElements = clone.querySelectorAll(selector);
    for (let i = 0; i < descendantElements.length; i++) {
      callback(descendantElements[i], cloneElements[i]);
    }
  }
}
var cloneUniqueId = 0;
function transferInputData(source, clone) {
  if (clone.type !== "file") {
    clone.value = source.value;
  }
  if (clone.type === "radio" && clone.name) {
    clone.name = `mat-clone-${clone.name}-${cloneUniqueId++}`;
  }
}
function transferCanvasData(source, clone) {
  const context = clone.getContext("2d");
  if (context) {
    try {
      context.drawImage(source, 0, 0);
    } catch {
    }
  }
}
function getRootNode(viewRef, _document) {
  const rootNodes = viewRef.rootNodes;
  if (rootNodes.length === 1 && rootNodes[0].nodeType === _document.ELEMENT_NODE) {
    return rootNodes[0];
  }
  const wrapper = _document.createElement("div");
  rootNodes.forEach((node) => wrapper.appendChild(node));
  return wrapper;
}
function parseCssTimeUnitsToMs(value) {
  const multiplier = value.toLowerCase().indexOf("ms") > -1 ? 1 : 1e3;
  return parseFloat(value) * multiplier;
}
function getTransformTransitionDurationInMs(element) {
  const computedStyle = getComputedStyle(element);
  const transitionedProperties = parseCssPropertyValue(computedStyle, "transition-property");
  const property = transitionedProperties.find((prop) => prop === "transform" || prop === "all");
  if (!property) {
    return 0;
  }
  const propertyIndex = transitionedProperties.indexOf(property);
  const rawDurations = parseCssPropertyValue(computedStyle, "transition-duration");
  const rawDelays = parseCssPropertyValue(computedStyle, "transition-delay");
  return parseCssTimeUnitsToMs(rawDurations[propertyIndex]) + parseCssTimeUnitsToMs(rawDelays[propertyIndex]);
}
function parseCssPropertyValue(computedStyle, name) {
  const value = computedStyle.getPropertyValue(name);
  return value.split(",").map((part) => part.trim());
}
var importantProperties = /* @__PURE__ */ new Set([
  // Needs to be important, because some `mat-table` sets `position: sticky !important`. See #22781.
  "position"
]);
var PreviewRef = class {
  constructor(_document, _rootElement, _direction, _initialDomRect, _previewTemplate, _previewClass, _pickupPositionOnPage, _initialTransform, _zIndex) {
    this._document = _document;
    this._rootElement = _rootElement;
    this._direction = _direction;
    this._initialDomRect = _initialDomRect;
    this._previewTemplate = _previewTemplate;
    this._previewClass = _previewClass;
    this._pickupPositionOnPage = _pickupPositionOnPage;
    this._initialTransform = _initialTransform;
    this._zIndex = _zIndex;
  }
  attach(parent) {
    this._wrapper = this._createWrapper();
    this._preview = this._createPreview();
    this._wrapper.appendChild(this._preview);
    parent.appendChild(this._wrapper);
    if (this._wrapper.showPopover) {
      this._wrapper.showPopover();
    }
  }
  destroy() {
    this._wrapper?.remove();
    this._previewEmbeddedView?.destroy();
    this._preview = this._wrapper = this._previewEmbeddedView = null;
  }
  setTransform(value) {
    this._preview.style.transform = value;
  }
  getBoundingClientRect() {
    return this._preview.getBoundingClientRect();
  }
  addClass(className) {
    this._preview.classList.add(className);
  }
  getTransitionDuration() {
    return getTransformTransitionDurationInMs(this._preview);
  }
  addEventListener(name, handler) {
    this._preview.addEventListener(name, handler);
  }
  removeEventListener(name, handler) {
    this._preview.removeEventListener(name, handler);
  }
  _createWrapper() {
    const wrapper = this._document.createElement("div");
    wrapper.setAttribute("popover", "manual");
    wrapper.setAttribute("dir", this._direction);
    wrapper.classList.add("cdk-drag-preview-container");
    extendStyles(wrapper.style, {
      // This is redundant, but we need it for browsers that don't support the popover API.
      "position": "fixed",
      "top": "0",
      "left": "0",
      "width": "100%",
      "height": "100%",
      "z-index": this._zIndex + "",
      // Reset the user agent styles.
      "background": "none",
      "border": "none",
      "pointer-events": "none",
      "margin": "0",
      "padding": "0"
    });
    toggleNativeDragInteractions(wrapper, false);
    return wrapper;
  }
  _createPreview() {
    const previewConfig = this._previewTemplate;
    const previewClass = this._previewClass;
    const previewTemplate = previewConfig ? previewConfig.template : null;
    let preview;
    if (previewTemplate && previewConfig) {
      const rootRect = previewConfig.matchSize ? this._initialDomRect : null;
      const viewRef = previewConfig.viewContainer.createEmbeddedView(previewTemplate, previewConfig.context);
      viewRef.detectChanges();
      preview = getRootNode(viewRef, this._document);
      this._previewEmbeddedView = viewRef;
      if (previewConfig.matchSize) {
        matchElementSize(preview, rootRect);
      } else {
        preview.style.transform = getTransform(this._pickupPositionOnPage.x, this._pickupPositionOnPage.y);
      }
    } else {
      preview = deepCloneNode(this._rootElement);
      matchElementSize(preview, this._initialDomRect);
      if (this._initialTransform) {
        preview.style.transform = this._initialTransform;
      }
    }
    extendStyles(preview.style, {
      // It's important that we disable the pointer events on the preview, because
      // it can throw off the `document.elementFromPoint` calls in the `CdkDropList`.
      "pointer-events": "none",
      // We have to reset the margin, because it can throw off positioning relative to the viewport.
      "margin": "0",
      "position": "absolute",
      "top": "0",
      "left": "0"
    }, importantProperties);
    toggleNativeDragInteractions(preview, false);
    preview.classList.add("cdk-drag-preview");
    if (previewClass) {
      if (Array.isArray(previewClass)) {
        previewClass.forEach((className) => preview.classList.add(className));
      } else {
        preview.classList.add(previewClass);
      }
    }
    return preview;
  }
};
var passiveEventListenerOptions = normalizePassiveListenerOptions({
  passive: true
});
var activeEventListenerOptions = normalizePassiveListenerOptions({
  passive: false
});
var activeCapturingEventOptions$1 = normalizePassiveListenerOptions({
  passive: false,
  capture: true
});
var MOUSE_EVENT_IGNORE_TIME = 800;
var dragImportantProperties = /* @__PURE__ */ new Set([
  // Needs to be important, because some `mat-table` sets `position: sticky !important`. See #22781.
  "position"
]);
var DragRef = class {
  /** Whether starting to drag this element is disabled. */
  get disabled() {
    return this._disabled || !!(this._dropContainer && this._dropContainer.disabled);
  }
  set disabled(value) {
    if (value !== this._disabled) {
      this._disabled = value;
      this._toggleNativeDragInteractions();
      this._handles.forEach((handle) => toggleNativeDragInteractions(handle, value));
    }
  }
  constructor(element, _config, _document, _ngZone, _viewportRuler, _dragDropRegistry) {
    this._config = _config;
    this._document = _document;
    this._ngZone = _ngZone;
    this._viewportRuler = _viewportRuler;
    this._dragDropRegistry = _dragDropRegistry;
    this._passiveTransform = {
      x: 0,
      y: 0
    };
    this._activeTransform = {
      x: 0,
      y: 0
    };
    this._hasStartedDragging = false;
    this._moveEvents = new Subject();
    this._pointerMoveSubscription = Subscription.EMPTY;
    this._pointerUpSubscription = Subscription.EMPTY;
    this._scrollSubscription = Subscription.EMPTY;
    this._resizeSubscription = Subscription.EMPTY;
    this._boundaryElement = null;
    this._nativeInteractionsEnabled = true;
    this._handles = [];
    this._disabledHandles = /* @__PURE__ */ new Set();
    this._direction = "ltr";
    this.dragStartDelay = 0;
    this._disabled = false;
    this.beforeStarted = new Subject();
    this.started = new Subject();
    this.released = new Subject();
    this.ended = new Subject();
    this.entered = new Subject();
    this.exited = new Subject();
    this.dropped = new Subject();
    this.moved = this._moveEvents;
    this._pointerDown = (event) => {
      this.beforeStarted.next();
      if (this._handles.length) {
        const targetHandle = this._getTargetHandle(event);
        if (targetHandle && !this._disabledHandles.has(targetHandle) && !this.disabled) {
          this._initializeDragSequence(targetHandle, event);
        }
      } else if (!this.disabled) {
        this._initializeDragSequence(this._rootElement, event);
      }
    };
    this._pointerMove = (event) => {
      const pointerPosition = this._getPointerPositionOnPage(event);
      if (!this._hasStartedDragging) {
        const distanceX = Math.abs(pointerPosition.x - this._pickupPositionOnPage.x);
        const distanceY = Math.abs(pointerPosition.y - this._pickupPositionOnPage.y);
        const isOverThreshold = distanceX + distanceY >= this._config.dragStartThreshold;
        if (isOverThreshold) {
          const isDelayElapsed = Date.now() >= this._dragStartTime + this._getDragStartDelay(event);
          const container = this._dropContainer;
          if (!isDelayElapsed) {
            this._endDragSequence(event);
            return;
          }
          if (!container || !container.isDragging() && !container.isReceiving()) {
            if (event.cancelable) {
              event.preventDefault();
            }
            this._hasStartedDragging = true;
            this._ngZone.run(() => this._startDragSequence(event));
          }
        }
        return;
      }
      if (event.cancelable) {
        event.preventDefault();
      }
      const constrainedPointerPosition = this._getConstrainedPointerPosition(pointerPosition);
      this._hasMoved = true;
      this._lastKnownPointerPosition = pointerPosition;
      this._updatePointerDirectionDelta(constrainedPointerPosition);
      if (this._dropContainer) {
        this._updateActiveDropContainer(constrainedPointerPosition, pointerPosition);
      } else {
        const offset = this.constrainPosition ? this._initialDomRect : this._pickupPositionOnPage;
        const activeTransform = this._activeTransform;
        activeTransform.x = constrainedPointerPosition.x - offset.x + this._passiveTransform.x;
        activeTransform.y = constrainedPointerPosition.y - offset.y + this._passiveTransform.y;
        this._applyRootElementTransform(activeTransform.x, activeTransform.y);
      }
      if (this._moveEvents.observers.length) {
        this._ngZone.run(() => {
          this._moveEvents.next({
            source: this,
            pointerPosition: constrainedPointerPosition,
            event,
            distance: this._getDragDistance(constrainedPointerPosition),
            delta: this._pointerDirectionDelta
          });
        });
      }
    };
    this._pointerUp = (event) => {
      this._endDragSequence(event);
    };
    this._nativeDragStart = (event) => {
      if (this._handles.length) {
        const targetHandle = this._getTargetHandle(event);
        if (targetHandle && !this._disabledHandles.has(targetHandle) && !this.disabled) {
          event.preventDefault();
        }
      } else if (!this.disabled) {
        event.preventDefault();
      }
    };
    this.withRootElement(element).withParent(_config.parentDragRef || null);
    this._parentPositions = new ParentPositionTracker(_document);
    _dragDropRegistry.registerDragItem(this);
  }
  /**
   * Returns the element that is being used as a placeholder
   * while the current element is being dragged.
   */
  getPlaceholderElement() {
    return this._placeholder;
  }
  /** Returns the root draggable element. */
  getRootElement() {
    return this._rootElement;
  }
  /**
   * Gets the currently-visible element that represents the drag item.
   * While dragging this is the placeholder, otherwise it's the root element.
   */
  getVisibleElement() {
    return this.isDragging() ? this.getPlaceholderElement() : this.getRootElement();
  }
  /** Registers the handles that can be used to drag the element. */
  withHandles(handles) {
    this._handles = handles.map((handle) => coerceElement(handle));
    this._handles.forEach((handle) => toggleNativeDragInteractions(handle, this.disabled));
    this._toggleNativeDragInteractions();
    const disabledHandles = /* @__PURE__ */ new Set();
    this._disabledHandles.forEach((handle) => {
      if (this._handles.indexOf(handle) > -1) {
        disabledHandles.add(handle);
      }
    });
    this._disabledHandles = disabledHandles;
    return this;
  }
  /**
   * Registers the template that should be used for the drag preview.
   * @param template Template that from which to stamp out the preview.
   */
  withPreviewTemplate(template) {
    this._previewTemplate = template;
    return this;
  }
  /**
   * Registers the template that should be used for the drag placeholder.
   * @param template Template that from which to stamp out the placeholder.
   */
  withPlaceholderTemplate(template) {
    this._placeholderTemplate = template;
    return this;
  }
  /**
   * Sets an alternate drag root element. The root element is the element that will be moved as
   * the user is dragging. Passing an alternate root element is useful when trying to enable
   * dragging on an element that you might not have access to.
   */
  withRootElement(rootElement) {
    const element = coerceElement(rootElement);
    if (element !== this._rootElement) {
      if (this._rootElement) {
        this._removeRootElementListeners(this._rootElement);
      }
      this._ngZone.runOutsideAngular(() => {
        element.addEventListener("mousedown", this._pointerDown, activeEventListenerOptions);
        element.addEventListener("touchstart", this._pointerDown, passiveEventListenerOptions);
        element.addEventListener("dragstart", this._nativeDragStart, activeEventListenerOptions);
      });
      this._initialTransform = void 0;
      this._rootElement = element;
    }
    if (typeof SVGElement !== "undefined" && this._rootElement instanceof SVGElement) {
      this._ownerSVGElement = this._rootElement.ownerSVGElement;
    }
    return this;
  }
  /**
   * Element to which the draggable's position will be constrained.
   */
  withBoundaryElement(boundaryElement) {
    this._boundaryElement = boundaryElement ? coerceElement(boundaryElement) : null;
    this._resizeSubscription.unsubscribe();
    if (boundaryElement) {
      this._resizeSubscription = this._viewportRuler.change(10).subscribe(() => this._containInsideBoundaryOnResize());
    }
    return this;
  }
  /** Sets the parent ref that the ref is nested in.  */
  withParent(parent) {
    this._parentDragRef = parent;
    return this;
  }
  /** Removes the dragging functionality from the DOM element. */
  dispose() {
    this._removeRootElementListeners(this._rootElement);
    if (this.isDragging()) {
      this._rootElement?.remove();
    }
    this._anchor?.remove();
    this._destroyPreview();
    this._destroyPlaceholder();
    this._dragDropRegistry.removeDragItem(this);
    this._removeListeners();
    this.beforeStarted.complete();
    this.started.complete();
    this.released.complete();
    this.ended.complete();
    this.entered.complete();
    this.exited.complete();
    this.dropped.complete();
    this._moveEvents.complete();
    this._handles = [];
    this._disabledHandles.clear();
    this._dropContainer = void 0;
    this._resizeSubscription.unsubscribe();
    this._parentPositions.clear();
    this._boundaryElement = this._rootElement = this._ownerSVGElement = this._placeholderTemplate = this._previewTemplate = this._anchor = this._parentDragRef = null;
  }
  /** Checks whether the element is currently being dragged. */
  isDragging() {
    return this._hasStartedDragging && this._dragDropRegistry.isDragging(this);
  }
  /** Resets a standalone drag item to its initial position. */
  reset() {
    this._rootElement.style.transform = this._initialTransform || "";
    this._activeTransform = {
      x: 0,
      y: 0
    };
    this._passiveTransform = {
      x: 0,
      y: 0
    };
  }
  /**
   * Sets a handle as disabled. While a handle is disabled, it'll capture and interrupt dragging.
   * @param handle Handle element that should be disabled.
   */
  disableHandle(handle) {
    if (!this._disabledHandles.has(handle) && this._handles.indexOf(handle) > -1) {
      this._disabledHandles.add(handle);
      toggleNativeDragInteractions(handle, true);
    }
  }
  /**
   * Enables a handle, if it has been disabled.
   * @param handle Handle element to be enabled.
   */
  enableHandle(handle) {
    if (this._disabledHandles.has(handle)) {
      this._disabledHandles.delete(handle);
      toggleNativeDragInteractions(handle, this.disabled);
    }
  }
  /** Sets the layout direction of the draggable item. */
  withDirection(direction) {
    this._direction = direction;
    return this;
  }
  /** Sets the container that the item is part of. */
  _withDropContainer(container) {
    this._dropContainer = container;
  }
  /**
   * Gets the current position in pixels the draggable outside of a drop container.
   */
  getFreeDragPosition() {
    const position = this.isDragging() ? this._activeTransform : this._passiveTransform;
    return {
      x: position.x,
      y: position.y
    };
  }
  /**
   * Sets the current position in pixels the draggable outside of a drop container.
   * @param value New position to be set.
   */
  setFreeDragPosition(value) {
    this._activeTransform = {
      x: 0,
      y: 0
    };
    this._passiveTransform.x = value.x;
    this._passiveTransform.y = value.y;
    if (!this._dropContainer) {
      this._applyRootElementTransform(value.x, value.y);
    }
    return this;
  }
  /**
   * Sets the container into which to insert the preview element.
   * @param value Container into which to insert the preview.
   */
  withPreviewContainer(value) {
    this._previewContainer = value;
    return this;
  }
  /** Updates the item's sort order based on the last-known pointer position. */
  _sortFromLastPointerPosition() {
    const position = this._lastKnownPointerPosition;
    if (position && this._dropContainer) {
      this._updateActiveDropContainer(this._getConstrainedPointerPosition(position), position);
    }
  }
  /** Unsubscribes from the global subscriptions. */
  _removeListeners() {
    this._pointerMoveSubscription.unsubscribe();
    this._pointerUpSubscription.unsubscribe();
    this._scrollSubscription.unsubscribe();
    this._getShadowRoot()?.removeEventListener("selectstart", shadowDomSelectStart, activeCapturingEventOptions$1);
  }
  /** Destroys the preview element and its ViewRef. */
  _destroyPreview() {
    this._preview?.destroy();
    this._preview = null;
  }
  /** Destroys the placeholder element and its ViewRef. */
  _destroyPlaceholder() {
    this._placeholder?.remove();
    this._placeholderRef?.destroy();
    this._placeholder = this._placeholderRef = null;
  }
  /**
   * Clears subscriptions and stops the dragging sequence.
   * @param event Browser event object that ended the sequence.
   */
  _endDragSequence(event) {
    if (!this._dragDropRegistry.isDragging(this)) {
      return;
    }
    this._removeListeners();
    this._dragDropRegistry.stopDragging(this);
    this._toggleNativeDragInteractions();
    if (this._handles) {
      this._rootElement.style.webkitTapHighlightColor = this._rootElementTapHighlight;
    }
    if (!this._hasStartedDragging) {
      return;
    }
    this.released.next({
      source: this,
      event
    });
    if (this._dropContainer) {
      this._dropContainer._stopScrolling();
      this._animatePreviewToPlaceholder().then(() => {
        this._cleanupDragArtifacts(event);
        this._cleanupCachedDimensions();
        this._dragDropRegistry.stopDragging(this);
      });
    } else {
      this._passiveTransform.x = this._activeTransform.x;
      const pointerPosition = this._getPointerPositionOnPage(event);
      this._passiveTransform.y = this._activeTransform.y;
      this._ngZone.run(() => {
        this.ended.next({
          source: this,
          distance: this._getDragDistance(pointerPosition),
          dropPoint: pointerPosition,
          event
        });
      });
      this._cleanupCachedDimensions();
      this._dragDropRegistry.stopDragging(this);
    }
  }
  /** Starts the dragging sequence. */
  _startDragSequence(event) {
    if (isTouchEvent(event)) {
      this._lastTouchEventTime = Date.now();
    }
    this._toggleNativeDragInteractions();
    const shadowRoot = this._getShadowRoot();
    const dropContainer = this._dropContainer;
    if (shadowRoot) {
      this._ngZone.runOutsideAngular(() => {
        shadowRoot.addEventListener("selectstart", shadowDomSelectStart, activeCapturingEventOptions$1);
      });
    }
    if (dropContainer) {
      const element = this._rootElement;
      const parent = element.parentNode;
      const placeholder = this._placeholder = this._createPlaceholderElement();
      const anchor = this._anchor = this._anchor || this._document.createComment("");
      parent.insertBefore(anchor, element);
      this._initialTransform = element.style.transform || "";
      this._preview = new PreviewRef(this._document, this._rootElement, this._direction, this._initialDomRect, this._previewTemplate || null, this.previewClass || null, this._pickupPositionOnPage, this._initialTransform, this._config.zIndex || 1e3);
      this._preview.attach(this._getPreviewInsertionPoint(parent, shadowRoot));
      toggleVisibility(element, false, dragImportantProperties);
      this._document.body.appendChild(parent.replaceChild(placeholder, element));
      this.started.next({
        source: this,
        event
      });
      dropContainer.start();
      this._initialContainer = dropContainer;
      this._initialIndex = dropContainer.getItemIndex(this);
    } else {
      this.started.next({
        source: this,
        event
      });
      this._initialContainer = this._initialIndex = void 0;
    }
    this._parentPositions.cache(dropContainer ? dropContainer.getScrollableParents() : []);
  }
  /**
   * Sets up the different variables and subscriptions
   * that will be necessary for the dragging sequence.
   * @param referenceElement Element that started the drag sequence.
   * @param event Browser event object that started the sequence.
   */
  _initializeDragSequence(referenceElement, event) {
    if (this._parentDragRef) {
      event.stopPropagation();
    }
    const isDragging = this.isDragging();
    const isTouchSequence = isTouchEvent(event);
    const isAuxiliaryMouseButton = !isTouchSequence && event.button !== 0;
    const rootElement = this._rootElement;
    const target = _getEventTarget(event);
    const isSyntheticEvent = !isTouchSequence && this._lastTouchEventTime && this._lastTouchEventTime + MOUSE_EVENT_IGNORE_TIME > Date.now();
    const isFakeEvent = isTouchSequence ? isFakeTouchstartFromScreenReader(event) : isFakeMousedownFromScreenReader(event);
    if (target && target.draggable && event.type === "mousedown") {
      event.preventDefault();
    }
    if (isDragging || isAuxiliaryMouseButton || isSyntheticEvent || isFakeEvent) {
      return;
    }
    if (this._handles.length) {
      const rootStyles = rootElement.style;
      this._rootElementTapHighlight = rootStyles.webkitTapHighlightColor || "";
      rootStyles.webkitTapHighlightColor = "transparent";
    }
    this._hasStartedDragging = this._hasMoved = false;
    this._removeListeners();
    this._initialDomRect = this._rootElement.getBoundingClientRect();
    this._pointerMoveSubscription = this._dragDropRegistry.pointerMove.subscribe(this._pointerMove);
    this._pointerUpSubscription = this._dragDropRegistry.pointerUp.subscribe(this._pointerUp);
    this._scrollSubscription = this._dragDropRegistry.scrolled(this._getShadowRoot()).subscribe((scrollEvent) => this._updateOnScroll(scrollEvent));
    if (this._boundaryElement) {
      this._boundaryRect = getMutableClientRect(this._boundaryElement);
    }
    const previewTemplate = this._previewTemplate;
    this._pickupPositionInElement = previewTemplate && previewTemplate.template && !previewTemplate.matchSize ? {
      x: 0,
      y: 0
    } : this._getPointerPositionInElement(this._initialDomRect, referenceElement, event);
    const pointerPosition = this._pickupPositionOnPage = this._lastKnownPointerPosition = this._getPointerPositionOnPage(event);
    this._pointerDirectionDelta = {
      x: 0,
      y: 0
    };
    this._pointerPositionAtLastDirectionChange = {
      x: pointerPosition.x,
      y: pointerPosition.y
    };
    this._dragStartTime = Date.now();
    this._dragDropRegistry.startDragging(this, event);
  }
  /** Cleans up the DOM artifacts that were added to facilitate the element being dragged. */
  _cleanupDragArtifacts(event) {
    toggleVisibility(this._rootElement, true, dragImportantProperties);
    this._anchor.parentNode.replaceChild(this._rootElement, this._anchor);
    this._destroyPreview();
    this._destroyPlaceholder();
    this._initialDomRect = this._boundaryRect = this._previewRect = this._initialTransform = void 0;
    this._ngZone.run(() => {
      const container = this._dropContainer;
      const currentIndex = container.getItemIndex(this);
      const pointerPosition = this._getPointerPositionOnPage(event);
      const distance = this._getDragDistance(pointerPosition);
      const isPointerOverContainer = container._isOverContainer(pointerPosition.x, pointerPosition.y);
      this.ended.next({
        source: this,
        distance,
        dropPoint: pointerPosition,
        event
      });
      this.dropped.next({
        item: this,
        currentIndex,
        previousIndex: this._initialIndex,
        container,
        previousContainer: this._initialContainer,
        isPointerOverContainer,
        distance,
        dropPoint: pointerPosition,
        event
      });
      container.drop(this, currentIndex, this._initialIndex, this._initialContainer, isPointerOverContainer, distance, pointerPosition, event);
      this._dropContainer = this._initialContainer;
    });
  }
  /**
   * Updates the item's position in its drop container, or moves it
   * into a new one, depending on its current drag position.
   */
  _updateActiveDropContainer({
    x,
    y
  }, {
    x: rawX,
    y: rawY
  }) {
    let newContainer = this._initialContainer._getSiblingContainerFromPosition(this, x, y);
    if (!newContainer && this._dropContainer !== this._initialContainer && this._initialContainer._isOverContainer(x, y)) {
      newContainer = this._initialContainer;
    }
    if (newContainer && newContainer !== this._dropContainer) {
      this._ngZone.run(() => {
        this.exited.next({
          item: this,
          container: this._dropContainer
        });
        this._dropContainer.exit(this);
        this._dropContainer = newContainer;
        this._dropContainer.enter(this, x, y, newContainer === this._initialContainer && // If we're re-entering the initial container and sorting is disabled,
        // put item the into its starting index to begin with.
        newContainer.sortingDisabled ? this._initialIndex : void 0);
        this.entered.next({
          item: this,
          container: newContainer,
          currentIndex: newContainer.getItemIndex(this)
        });
      });
    }
    if (this.isDragging()) {
      this._dropContainer._startScrollingIfNecessary(rawX, rawY);
      this._dropContainer._sortItem(this, x, y, this._pointerDirectionDelta);
      if (this.constrainPosition) {
        this._applyPreviewTransform(x, y);
      } else {
        this._applyPreviewTransform(x - this._pickupPositionInElement.x, y - this._pickupPositionInElement.y);
      }
    }
  }
  /**
   * Animates the preview element from its current position to the location of the drop placeholder.
   * @returns Promise that resolves when the animation completes.
   */
  _animatePreviewToPlaceholder() {
    if (!this._hasMoved) {
      return Promise.resolve();
    }
    const placeholderRect = this._placeholder.getBoundingClientRect();
    this._preview.addClass("cdk-drag-animating");
    this._applyPreviewTransform(placeholderRect.left, placeholderRect.top);
    const duration = this._preview.getTransitionDuration();
    if (duration === 0) {
      return Promise.resolve();
    }
    return this._ngZone.runOutsideAngular(() => {
      return new Promise((resolve) => {
        const handler = (event) => {
          if (!event || _getEventTarget(event) === this._preview && event.propertyName === "transform") {
            this._preview?.removeEventListener("transitionend", handler);
            resolve();
            clearTimeout(timeout);
          }
        };
        const timeout = setTimeout(handler, duration * 1.5);
        this._preview.addEventListener("transitionend", handler);
      });
    });
  }
  /** Creates an element that will be shown instead of the current element while dragging. */
  _createPlaceholderElement() {
    const placeholderConfig = this._placeholderTemplate;
    const placeholderTemplate = placeholderConfig ? placeholderConfig.template : null;
    let placeholder;
    if (placeholderTemplate) {
      this._placeholderRef = placeholderConfig.viewContainer.createEmbeddedView(placeholderTemplate, placeholderConfig.context);
      this._placeholderRef.detectChanges();
      placeholder = getRootNode(this._placeholderRef, this._document);
    } else {
      placeholder = deepCloneNode(this._rootElement);
    }
    placeholder.style.pointerEvents = "none";
    placeholder.classList.add("cdk-drag-placeholder");
    return placeholder;
  }
  /**
   * Figures out the coordinates at which an element was picked up.
   * @param referenceElement Element that initiated the dragging.
   * @param event Event that initiated the dragging.
   */
  _getPointerPositionInElement(elementRect, referenceElement, event) {
    const handleElement = referenceElement === this._rootElement ? null : referenceElement;
    const referenceRect = handleElement ? handleElement.getBoundingClientRect() : elementRect;
    const point = isTouchEvent(event) ? event.targetTouches[0] : event;
    const scrollPosition = this._getViewportScrollPosition();
    const x = point.pageX - referenceRect.left - scrollPosition.left;
    const y = point.pageY - referenceRect.top - scrollPosition.top;
    return {
      x: referenceRect.left - elementRect.left + x,
      y: referenceRect.top - elementRect.top + y
    };
  }
  /** Determines the point of the page that was touched by the user. */
  _getPointerPositionOnPage(event) {
    const scrollPosition = this._getViewportScrollPosition();
    const point = isTouchEvent(event) ? (
      // `touches` will be empty for start/end events so we have to fall back to `changedTouches`.
      // Also note that on real devices we're guaranteed for either `touches` or `changedTouches`
      // to have a value, but Firefox in device emulation mode has a bug where both can be empty
      // for `touchstart` and `touchend` so we fall back to a dummy object in order to avoid
      // throwing an error. The value returned here will be incorrect, but since this only
      // breaks inside a developer tool and the value is only used for secondary information,
      // we can get away with it. See https://bugzilla.mozilla.org/show_bug.cgi?id=1615824.
      event.touches[0] || event.changedTouches[0] || {
        pageX: 0,
        pageY: 0
      }
    ) : event;
    const x = point.pageX - scrollPosition.left;
    const y = point.pageY - scrollPosition.top;
    if (this._ownerSVGElement) {
      const svgMatrix = this._ownerSVGElement.getScreenCTM();
      if (svgMatrix) {
        const svgPoint = this._ownerSVGElement.createSVGPoint();
        svgPoint.x = x;
        svgPoint.y = y;
        return svgPoint.matrixTransform(svgMatrix.inverse());
      }
    }
    return {
      x,
      y
    };
  }
  /** Gets the pointer position on the page, accounting for any position constraints. */
  _getConstrainedPointerPosition(point) {
    const dropContainerLock = this._dropContainer ? this._dropContainer.lockAxis : null;
    let {
      x,
      y
    } = this.constrainPosition ? this.constrainPosition(point, this, this._initialDomRect, this._pickupPositionInElement) : point;
    if (this.lockAxis === "x" || dropContainerLock === "x") {
      y = this._pickupPositionOnPage.y - (this.constrainPosition ? this._pickupPositionInElement.y : 0);
    } else if (this.lockAxis === "y" || dropContainerLock === "y") {
      x = this._pickupPositionOnPage.x - (this.constrainPosition ? this._pickupPositionInElement.x : 0);
    }
    if (this._boundaryRect) {
      const {
        x: pickupX,
        y: pickupY
      } = !this.constrainPosition ? this._pickupPositionInElement : {
        x: 0,
        y: 0
      };
      const boundaryRect = this._boundaryRect;
      const {
        width: previewWidth,
        height: previewHeight
      } = this._getPreviewRect();
      const minY = boundaryRect.top + pickupY;
      const maxY = boundaryRect.bottom - (previewHeight - pickupY);
      const minX = boundaryRect.left + pickupX;
      const maxX = boundaryRect.right - (previewWidth - pickupX);
      x = clamp$1(x, minX, maxX);
      y = clamp$1(y, minY, maxY);
    }
    return {
      x,
      y
    };
  }
  /** Updates the current drag delta, based on the user's current pointer position on the page. */
  _updatePointerDirectionDelta(pointerPositionOnPage) {
    const {
      x,
      y
    } = pointerPositionOnPage;
    const delta = this._pointerDirectionDelta;
    const positionSinceLastChange = this._pointerPositionAtLastDirectionChange;
    const changeX = Math.abs(x - positionSinceLastChange.x);
    const changeY = Math.abs(y - positionSinceLastChange.y);
    if (changeX > this._config.pointerDirectionChangeThreshold) {
      delta.x = x > positionSinceLastChange.x ? 1 : -1;
      positionSinceLastChange.x = x;
    }
    if (changeY > this._config.pointerDirectionChangeThreshold) {
      delta.y = y > positionSinceLastChange.y ? 1 : -1;
      positionSinceLastChange.y = y;
    }
    return delta;
  }
  /** Toggles the native drag interactions, based on how many handles are registered. */
  _toggleNativeDragInteractions() {
    if (!this._rootElement || !this._handles) {
      return;
    }
    const shouldEnable = this._handles.length > 0 || !this.isDragging();
    if (shouldEnable !== this._nativeInteractionsEnabled) {
      this._nativeInteractionsEnabled = shouldEnable;
      toggleNativeDragInteractions(this._rootElement, shouldEnable);
    }
  }
  /** Removes the manually-added event listeners from the root element. */
  _removeRootElementListeners(element) {
    element.removeEventListener("mousedown", this._pointerDown, activeEventListenerOptions);
    element.removeEventListener("touchstart", this._pointerDown, passiveEventListenerOptions);
    element.removeEventListener("dragstart", this._nativeDragStart, activeEventListenerOptions);
  }
  /**
   * Applies a `transform` to the root element, taking into account any existing transforms on it.
   * @param x New transform value along the X axis.
   * @param y New transform value along the Y axis.
   */
  _applyRootElementTransform(x, y) {
    const transform = getTransform(x, y);
    const styles = this._rootElement.style;
    if (this._initialTransform == null) {
      this._initialTransform = styles.transform && styles.transform != "none" ? styles.transform : "";
    }
    styles.transform = combineTransforms(transform, this._initialTransform);
  }
  /**
   * Applies a `transform` to the preview, taking into account any existing transforms on it.
   * @param x New transform value along the X axis.
   * @param y New transform value along the Y axis.
   */
  _applyPreviewTransform(x, y) {
    const initialTransform = this._previewTemplate?.template ? void 0 : this._initialTransform;
    const transform = getTransform(x, y);
    this._preview.setTransform(combineTransforms(transform, initialTransform));
  }
  /**
   * Gets the distance that the user has dragged during the current drag sequence.
   * @param currentPosition Current position of the user's pointer.
   */
  _getDragDistance(currentPosition) {
    const pickupPosition = this._pickupPositionOnPage;
    if (pickupPosition) {
      return {
        x: currentPosition.x - pickupPosition.x,
        y: currentPosition.y - pickupPosition.y
      };
    }
    return {
      x: 0,
      y: 0
    };
  }
  /** Cleans up any cached element dimensions that we don't need after dragging has stopped. */
  _cleanupCachedDimensions() {
    this._boundaryRect = this._previewRect = void 0;
    this._parentPositions.clear();
  }
  /**
   * Checks whether the element is still inside its boundary after the viewport has been resized.
   * If not, the position is adjusted so that the element fits again.
   */
  _containInsideBoundaryOnResize() {
    let {
      x,
      y
    } = this._passiveTransform;
    if (x === 0 && y === 0 || this.isDragging() || !this._boundaryElement) {
      return;
    }
    const elementRect = this._rootElement.getBoundingClientRect();
    const boundaryRect = this._boundaryElement.getBoundingClientRect();
    if (boundaryRect.width === 0 && boundaryRect.height === 0 || elementRect.width === 0 && elementRect.height === 0) {
      return;
    }
    const leftOverflow = boundaryRect.left - elementRect.left;
    const rightOverflow = elementRect.right - boundaryRect.right;
    const topOverflow = boundaryRect.top - elementRect.top;
    const bottomOverflow = elementRect.bottom - boundaryRect.bottom;
    if (boundaryRect.width > elementRect.width) {
      if (leftOverflow > 0) {
        x += leftOverflow;
      }
      if (rightOverflow > 0) {
        x -= rightOverflow;
      }
    } else {
      x = 0;
    }
    if (boundaryRect.height > elementRect.height) {
      if (topOverflow > 0) {
        y += topOverflow;
      }
      if (bottomOverflow > 0) {
        y -= bottomOverflow;
      }
    } else {
      y = 0;
    }
    if (x !== this._passiveTransform.x || y !== this._passiveTransform.y) {
      this.setFreeDragPosition({
        y,
        x
      });
    }
  }
  /** Gets the drag start delay, based on the event type. */
  _getDragStartDelay(event) {
    const value = this.dragStartDelay;
    if (typeof value === "number") {
      return value;
    } else if (isTouchEvent(event)) {
      return value.touch;
    }
    return value ? value.mouse : 0;
  }
  /** Updates the internal state of the draggable element when scrolling has occurred. */
  _updateOnScroll(event) {
    const scrollDifference = this._parentPositions.handleScroll(event);
    if (scrollDifference) {
      const target = _getEventTarget(event);
      if (this._boundaryRect && target !== this._boundaryElement && target.contains(this._boundaryElement)) {
        adjustDomRect(this._boundaryRect, scrollDifference.top, scrollDifference.left);
      }
      this._pickupPositionOnPage.x += scrollDifference.left;
      this._pickupPositionOnPage.y += scrollDifference.top;
      if (!this._dropContainer) {
        this._activeTransform.x -= scrollDifference.left;
        this._activeTransform.y -= scrollDifference.top;
        this._applyRootElementTransform(this._activeTransform.x, this._activeTransform.y);
      }
    }
  }
  /** Gets the scroll position of the viewport. */
  _getViewportScrollPosition() {
    return this._parentPositions.positions.get(this._document)?.scrollPosition || this._parentPositions.getViewportScrollPosition();
  }
  /**
   * Lazily resolves and returns the shadow root of the element. We do this in a function, rather
   * than saving it in property directly on init, because we want to resolve it as late as possible
   * in order to ensure that the element has been moved into the shadow DOM. Doing it inside the
   * constructor might be too early if the element is inside of something like `ngFor` or `ngIf`.
   */
  _getShadowRoot() {
    if (this._cachedShadowRoot === void 0) {
      this._cachedShadowRoot = _getShadowRoot(this._rootElement);
    }
    return this._cachedShadowRoot;
  }
  /** Gets the element into which the drag preview should be inserted. */
  _getPreviewInsertionPoint(initialParent, shadowRoot) {
    const previewContainer = this._previewContainer || "global";
    if (previewContainer === "parent") {
      return initialParent;
    }
    if (previewContainer === "global") {
      const documentRef = this._document;
      return shadowRoot || documentRef.fullscreenElement || documentRef.webkitFullscreenElement || documentRef.mozFullScreenElement || documentRef.msFullscreenElement || documentRef.body;
    }
    return coerceElement(previewContainer);
  }
  /** Lazily resolves and returns the dimensions of the preview. */
  _getPreviewRect() {
    if (!this._previewRect || !this._previewRect.width && !this._previewRect.height) {
      this._previewRect = this._preview ? this._preview.getBoundingClientRect() : this._initialDomRect;
    }
    return this._previewRect;
  }
  /** Gets a handle that is the target of an event. */
  _getTargetHandle(event) {
    return this._handles.find((handle) => {
      return event.target && (event.target === handle || handle.contains(event.target));
    });
  }
};
function clamp$1(value, min2, max2) {
  return Math.max(min2, Math.min(max2, value));
}
function isTouchEvent(event) {
  return event.type[0] === "t";
}
function shadowDomSelectStart(event) {
  event.preventDefault();
}
function moveItemInArray(array, fromIndex, toIndex) {
  const from2 = clamp(fromIndex, array.length - 1);
  const to = clamp(toIndex, array.length - 1);
  if (from2 === to) {
    return;
  }
  const target = array[from2];
  const delta = to < from2 ? -1 : 1;
  for (let i = from2; i !== to; i += delta) {
    array[i] = array[i + delta];
  }
  array[to] = target;
}
function clamp(value, max2) {
  return Math.max(0, Math.min(max2, value));
}
var SingleAxisSortStrategy = class {
  constructor(_element, _dragDropRegistry) {
    this._element = _element;
    this._dragDropRegistry = _dragDropRegistry;
    this._itemPositions = [];
    this.orientation = "vertical";
    this._previousSwap = {
      drag: null,
      delta: 0,
      overlaps: false
    };
  }
  /**
   * To be called when the drag sequence starts.
   * @param items Items that are currently in the list.
   */
  start(items) {
    this.withItems(items);
  }
  /**
   * To be called when an item is being sorted.
   * @param item Item to be sorted.
   * @param pointerX Position of the item along the X axis.
   * @param pointerY Position of the item along the Y axis.
   * @param pointerDelta Direction in which the pointer is moving along each axis.
   */
  sort(item, pointerX, pointerY, pointerDelta) {
    const siblings = this._itemPositions;
    const newIndex = this._getItemIndexFromPointerPosition(item, pointerX, pointerY, pointerDelta);
    if (newIndex === -1 && siblings.length > 0) {
      return null;
    }
    const isHorizontal = this.orientation === "horizontal";
    const currentIndex = siblings.findIndex((currentItem) => currentItem.drag === item);
    const siblingAtNewPosition = siblings[newIndex];
    const currentPosition = siblings[currentIndex].clientRect;
    const newPosition = siblingAtNewPosition.clientRect;
    const delta = currentIndex > newIndex ? 1 : -1;
    const itemOffset = this._getItemOffsetPx(currentPosition, newPosition, delta);
    const siblingOffset = this._getSiblingOffsetPx(currentIndex, siblings, delta);
    const oldOrder = siblings.slice();
    moveItemInArray(siblings, currentIndex, newIndex);
    siblings.forEach((sibling, index) => {
      if (oldOrder[index] === sibling) {
        return;
      }
      const isDraggedItem = sibling.drag === item;
      const offset = isDraggedItem ? itemOffset : siblingOffset;
      const elementToOffset = isDraggedItem ? item.getPlaceholderElement() : sibling.drag.getRootElement();
      sibling.offset += offset;
      if (isHorizontal) {
        elementToOffset.style.transform = combineTransforms(`translate3d(${Math.round(sibling.offset)}px, 0, 0)`, sibling.initialTransform);
        adjustDomRect(sibling.clientRect, 0, offset);
      } else {
        elementToOffset.style.transform = combineTransforms(`translate3d(0, ${Math.round(sibling.offset)}px, 0)`, sibling.initialTransform);
        adjustDomRect(sibling.clientRect, offset, 0);
      }
    });
    this._previousSwap.overlaps = isInsideClientRect(newPosition, pointerX, pointerY);
    this._previousSwap.drag = siblingAtNewPosition.drag;
    this._previousSwap.delta = isHorizontal ? pointerDelta.x : pointerDelta.y;
    return {
      previousIndex: currentIndex,
      currentIndex: newIndex
    };
  }
  /**
   * Called when an item is being moved into the container.
   * @param item Item that was moved into the container.
   * @param pointerX Position of the item along the X axis.
   * @param pointerY Position of the item along the Y axis.
   * @param index Index at which the item entered. If omitted, the container will try to figure it
   *   out automatically.
   */
  enter(item, pointerX, pointerY, index) {
    const newIndex = index == null || index < 0 ? (
      // We use the coordinates of where the item entered the drop
      // zone to figure out at which index it should be inserted.
      this._getItemIndexFromPointerPosition(item, pointerX, pointerY)
    ) : index;
    const activeDraggables = this._activeDraggables;
    const currentIndex = activeDraggables.indexOf(item);
    const placeholder = item.getPlaceholderElement();
    let newPositionReference = activeDraggables[newIndex];
    if (newPositionReference === item) {
      newPositionReference = activeDraggables[newIndex + 1];
    }
    if (!newPositionReference && (newIndex == null || newIndex === -1 || newIndex < activeDraggables.length - 1) && this._shouldEnterAsFirstChild(pointerX, pointerY)) {
      newPositionReference = activeDraggables[0];
    }
    if (currentIndex > -1) {
      activeDraggables.splice(currentIndex, 1);
    }
    if (newPositionReference && !this._dragDropRegistry.isDragging(newPositionReference)) {
      const element = newPositionReference.getRootElement();
      element.parentElement.insertBefore(placeholder, element);
      activeDraggables.splice(newIndex, 0, item);
    } else {
      coerceElement(this._element).appendChild(placeholder);
      activeDraggables.push(item);
    }
    placeholder.style.transform = "";
    this._cacheItemPositions();
  }
  /** Sets the items that are currently part of the list. */
  withItems(items) {
    this._activeDraggables = items.slice();
    this._cacheItemPositions();
  }
  /** Assigns a sort predicate to the strategy. */
  withSortPredicate(predicate) {
    this._sortPredicate = predicate;
  }
  /** Resets the strategy to its initial state before dragging was started. */
  reset() {
    this._activeDraggables.forEach((item) => {
      const rootElement = item.getRootElement();
      if (rootElement) {
        const initialTransform = this._itemPositions.find((p) => p.drag === item)?.initialTransform;
        rootElement.style.transform = initialTransform || "";
      }
    });
    this._itemPositions = [];
    this._activeDraggables = [];
    this._previousSwap.drag = null;
    this._previousSwap.delta = 0;
    this._previousSwap.overlaps = false;
  }
  /**
   * Gets a snapshot of items currently in the list.
   * Can include items that we dragged in from another list.
   */
  getActiveItemsSnapshot() {
    return this._activeDraggables;
  }
  /** Gets the index of a specific item. */
  getItemIndex(item) {
    const items = this.orientation === "horizontal" && this.direction === "rtl" ? this._itemPositions.slice().reverse() : this._itemPositions;
    return items.findIndex((currentItem) => currentItem.drag === item);
  }
  /** Used to notify the strategy that the scroll position has changed. */
  updateOnScroll(topDifference, leftDifference) {
    this._itemPositions.forEach(({
      clientRect
    }) => {
      adjustDomRect(clientRect, topDifference, leftDifference);
    });
    this._itemPositions.forEach(({
      drag
    }) => {
      if (this._dragDropRegistry.isDragging(drag)) {
        drag._sortFromLastPointerPosition();
      }
    });
  }
  /** Refreshes the position cache of the items and sibling containers. */
  _cacheItemPositions() {
    const isHorizontal = this.orientation === "horizontal";
    this._itemPositions = this._activeDraggables.map((drag) => {
      const elementToMeasure = drag.getVisibleElement();
      return {
        drag,
        offset: 0,
        initialTransform: elementToMeasure.style.transform || "",
        clientRect: getMutableClientRect(elementToMeasure)
      };
    }).sort((a, b) => {
      return isHorizontal ? a.clientRect.left - b.clientRect.left : a.clientRect.top - b.clientRect.top;
    });
  }
  /**
   * Gets the offset in pixels by which the item that is being dragged should be moved.
   * @param currentPosition Current position of the item.
   * @param newPosition Position of the item where the current item should be moved.
   * @param delta Direction in which the user is moving.
   */
  _getItemOffsetPx(currentPosition, newPosition, delta) {
    const isHorizontal = this.orientation === "horizontal";
    let itemOffset = isHorizontal ? newPosition.left - currentPosition.left : newPosition.top - currentPosition.top;
    if (delta === -1) {
      itemOffset += isHorizontal ? newPosition.width - currentPosition.width : newPosition.height - currentPosition.height;
    }
    return itemOffset;
  }
  /**
   * Gets the offset in pixels by which the items that aren't being dragged should be moved.
   * @param currentIndex Index of the item currently being dragged.
   * @param siblings All of the items in the list.
   * @param delta Direction in which the user is moving.
   */
  _getSiblingOffsetPx(currentIndex, siblings, delta) {
    const isHorizontal = this.orientation === "horizontal";
    const currentPosition = siblings[currentIndex].clientRect;
    const immediateSibling = siblings[currentIndex + delta * -1];
    let siblingOffset = currentPosition[isHorizontal ? "width" : "height"] * delta;
    if (immediateSibling) {
      const start = isHorizontal ? "left" : "top";
      const end = isHorizontal ? "right" : "bottom";
      if (delta === -1) {
        siblingOffset -= immediateSibling.clientRect[start] - currentPosition[end];
      } else {
        siblingOffset += currentPosition[start] - immediateSibling.clientRect[end];
      }
    }
    return siblingOffset;
  }
  /**
   * Checks if pointer is entering in the first position
   * @param pointerX Position of the user's pointer along the X axis.
   * @param pointerY Position of the user's pointer along the Y axis.
   */
  _shouldEnterAsFirstChild(pointerX, pointerY) {
    if (!this._activeDraggables.length) {
      return false;
    }
    const itemPositions = this._itemPositions;
    const isHorizontal = this.orientation === "horizontal";
    const reversed = itemPositions[0].drag !== this._activeDraggables[0];
    if (reversed) {
      const lastItemRect = itemPositions[itemPositions.length - 1].clientRect;
      return isHorizontal ? pointerX >= lastItemRect.right : pointerY >= lastItemRect.bottom;
    } else {
      const firstItemRect = itemPositions[0].clientRect;
      return isHorizontal ? pointerX <= firstItemRect.left : pointerY <= firstItemRect.top;
    }
  }
  /**
   * Gets the index of an item in the drop container, based on the position of the user's pointer.
   * @param item Item that is being sorted.
   * @param pointerX Position of the user's pointer along the X axis.
   * @param pointerY Position of the user's pointer along the Y axis.
   * @param delta Direction in which the user is moving their pointer.
   */
  _getItemIndexFromPointerPosition(item, pointerX, pointerY, delta) {
    const isHorizontal = this.orientation === "horizontal";
    const index = this._itemPositions.findIndex(({
      drag,
      clientRect
    }) => {
      if (drag === item) {
        return false;
      }
      if (delta) {
        const direction = isHorizontal ? delta.x : delta.y;
        if (drag === this._previousSwap.drag && this._previousSwap.overlaps && direction === this._previousSwap.delta) {
          return false;
        }
      }
      return isHorizontal ? (
        // Round these down since most browsers report client rects with
        // sub-pixel precision, whereas the pointer coordinates are rounded to pixels.
        pointerX >= Math.floor(clientRect.left) && pointerX < Math.floor(clientRect.right)
      ) : pointerY >= Math.floor(clientRect.top) && pointerY < Math.floor(clientRect.bottom);
    });
    return index === -1 || !this._sortPredicate(index, item) ? -1 : index;
  }
};
var DROP_PROXIMITY_THRESHOLD = 0.05;
var SCROLL_PROXIMITY_THRESHOLD = 0.05;
var AutoScrollVerticalDirection;
(function(AutoScrollVerticalDirection2) {
  AutoScrollVerticalDirection2[AutoScrollVerticalDirection2["NONE"] = 0] = "NONE";
  AutoScrollVerticalDirection2[AutoScrollVerticalDirection2["UP"] = 1] = "UP";
  AutoScrollVerticalDirection2[AutoScrollVerticalDirection2["DOWN"] = 2] = "DOWN";
})(AutoScrollVerticalDirection || (AutoScrollVerticalDirection = {}));
var AutoScrollHorizontalDirection;
(function(AutoScrollHorizontalDirection2) {
  AutoScrollHorizontalDirection2[AutoScrollHorizontalDirection2["NONE"] = 0] = "NONE";
  AutoScrollHorizontalDirection2[AutoScrollHorizontalDirection2["LEFT"] = 1] = "LEFT";
  AutoScrollHorizontalDirection2[AutoScrollHorizontalDirection2["RIGHT"] = 2] = "RIGHT";
})(AutoScrollHorizontalDirection || (AutoScrollHorizontalDirection = {}));
var DropListRef = class {
  constructor(element, _dragDropRegistry, _document, _ngZone, _viewportRuler) {
    this._dragDropRegistry = _dragDropRegistry;
    this._ngZone = _ngZone;
    this._viewportRuler = _viewportRuler;
    this.disabled = false;
    this.sortingDisabled = false;
    this.autoScrollDisabled = false;
    this.autoScrollStep = 2;
    this.enterPredicate = () => true;
    this.sortPredicate = () => true;
    this.beforeStarted = new Subject();
    this.entered = new Subject();
    this.exited = new Subject();
    this.dropped = new Subject();
    this.sorted = new Subject();
    this.receivingStarted = new Subject();
    this.receivingStopped = new Subject();
    this._isDragging = false;
    this._draggables = [];
    this._siblings = [];
    this._activeSiblings = /* @__PURE__ */ new Set();
    this._viewportScrollSubscription = Subscription.EMPTY;
    this._verticalScrollDirection = AutoScrollVerticalDirection.NONE;
    this._horizontalScrollDirection = AutoScrollHorizontalDirection.NONE;
    this._stopScrollTimers = new Subject();
    this._cachedShadowRoot = null;
    this._startScrollInterval = () => {
      this._stopScrolling();
      interval(0, animationFrameScheduler).pipe(takeUntil(this._stopScrollTimers)).subscribe(() => {
        const node = this._scrollNode;
        const scrollStep = this.autoScrollStep;
        if (this._verticalScrollDirection === AutoScrollVerticalDirection.UP) {
          node.scrollBy(0, -scrollStep);
        } else if (this._verticalScrollDirection === AutoScrollVerticalDirection.DOWN) {
          node.scrollBy(0, scrollStep);
        }
        if (this._horizontalScrollDirection === AutoScrollHorizontalDirection.LEFT) {
          node.scrollBy(-scrollStep, 0);
        } else if (this._horizontalScrollDirection === AutoScrollHorizontalDirection.RIGHT) {
          node.scrollBy(scrollStep, 0);
        }
      });
    };
    this.element = coerceElement(element);
    this._document = _document;
    this.withScrollableParents([this.element]);
    _dragDropRegistry.registerDropContainer(this);
    this._parentPositions = new ParentPositionTracker(_document);
    this._sortStrategy = new SingleAxisSortStrategy(this.element, _dragDropRegistry);
    this._sortStrategy.withSortPredicate((index, item) => this.sortPredicate(index, item, this));
  }
  /** Removes the drop list functionality from the DOM element. */
  dispose() {
    this._stopScrolling();
    this._stopScrollTimers.complete();
    this._viewportScrollSubscription.unsubscribe();
    this.beforeStarted.complete();
    this.entered.complete();
    this.exited.complete();
    this.dropped.complete();
    this.sorted.complete();
    this.receivingStarted.complete();
    this.receivingStopped.complete();
    this._activeSiblings.clear();
    this._scrollNode = null;
    this._parentPositions.clear();
    this._dragDropRegistry.removeDropContainer(this);
  }
  /** Whether an item from this list is currently being dragged. */
  isDragging() {
    return this._isDragging;
  }
  /** Starts dragging an item. */
  start() {
    this._draggingStarted();
    this._notifyReceivingSiblings();
  }
  /**
   * Attempts to move an item into the container.
   * @param item Item that was moved into the container.
   * @param pointerX Position of the item along the X axis.
   * @param pointerY Position of the item along the Y axis.
   * @param index Index at which the item entered. If omitted, the container will try to figure it
   *   out automatically.
   */
  enter(item, pointerX, pointerY, index) {
    this._draggingStarted();
    if (index == null && this.sortingDisabled) {
      index = this._draggables.indexOf(item);
    }
    this._sortStrategy.enter(item, pointerX, pointerY, index);
    this._cacheParentPositions();
    this._notifyReceivingSiblings();
    this.entered.next({
      item,
      container: this,
      currentIndex: this.getItemIndex(item)
    });
  }
  /**
   * Removes an item from the container after it was dragged into another container by the user.
   * @param item Item that was dragged out.
   */
  exit(item) {
    this._reset();
    this.exited.next({
      item,
      container: this
    });
  }
  /**
   * Drops an item into this container.
   * @param item Item being dropped into the container.
   * @param currentIndex Index at which the item should be inserted.
   * @param previousIndex Index of the item when dragging started.
   * @param previousContainer Container from which the item got dragged in.
   * @param isPointerOverContainer Whether the user's pointer was over the
   *    container when the item was dropped.
   * @param distance Distance the user has dragged since the start of the dragging sequence.
   * @param event Event that triggered the dropping sequence.
   *
   * @breaking-change 15.0.0 `previousIndex` and `event` parameters to become required.
   */
  drop(item, currentIndex, previousIndex, previousContainer, isPointerOverContainer, distance, dropPoint, event = {}) {
    this._reset();
    this.dropped.next({
      item,
      currentIndex,
      previousIndex,
      container: this,
      previousContainer,
      isPointerOverContainer,
      distance,
      dropPoint,
      event
    });
  }
  /**
   * Sets the draggable items that are a part of this list.
   * @param items Items that are a part of this list.
   */
  withItems(items) {
    const previousItems = this._draggables;
    this._draggables = items;
    items.forEach((item) => item._withDropContainer(this));
    if (this.isDragging()) {
      const draggedItems = previousItems.filter((item) => item.isDragging());
      if (draggedItems.every((item) => items.indexOf(item) === -1)) {
        this._reset();
      } else {
        this._sortStrategy.withItems(this._draggables);
      }
    }
    return this;
  }
  /** Sets the layout direction of the drop list. */
  withDirection(direction) {
    this._sortStrategy.direction = direction;
    return this;
  }
  /**
   * Sets the containers that are connected to this one. When two or more containers are
   * connected, the user will be allowed to transfer items between them.
   * @param connectedTo Other containers that the current containers should be connected to.
   */
  connectedTo(connectedTo) {
    this._siblings = connectedTo.slice();
    return this;
  }
  /**
   * Sets the orientation of the container.
   * @param orientation New orientation for the container.
   */
  withOrientation(orientation) {
    this._sortStrategy.orientation = orientation;
    return this;
  }
  /**
   * Sets which parent elements are can be scrolled while the user is dragging.
   * @param elements Elements that can be scrolled.
   */
  withScrollableParents(elements) {
    const element = coerceElement(this.element);
    this._scrollableElements = elements.indexOf(element) === -1 ? [element, ...elements] : elements.slice();
    return this;
  }
  /** Gets the scrollable parents that are registered with this drop container. */
  getScrollableParents() {
    return this._scrollableElements;
  }
  /**
   * Figures out the index of an item in the container.
   * @param item Item whose index should be determined.
   */
  getItemIndex(item) {
    return this._isDragging ? this._sortStrategy.getItemIndex(item) : this._draggables.indexOf(item);
  }
  /**
   * Whether the list is able to receive the item that
   * is currently being dragged inside a connected drop list.
   */
  isReceiving() {
    return this._activeSiblings.size > 0;
  }
  /**
   * Sorts an item inside the container based on its position.
   * @param item Item to be sorted.
   * @param pointerX Position of the item along the X axis.
   * @param pointerY Position of the item along the Y axis.
   * @param pointerDelta Direction in which the pointer is moving along each axis.
   */
  _sortItem(item, pointerX, pointerY, pointerDelta) {
    if (this.sortingDisabled || !this._domRect || !isPointerNearDomRect(this._domRect, DROP_PROXIMITY_THRESHOLD, pointerX, pointerY)) {
      return;
    }
    const result = this._sortStrategy.sort(item, pointerX, pointerY, pointerDelta);
    if (result) {
      this.sorted.next({
        previousIndex: result.previousIndex,
        currentIndex: result.currentIndex,
        container: this,
        item
      });
    }
  }
  /**
   * Checks whether the user's pointer is close to the edges of either the
   * viewport or the drop list and starts the auto-scroll sequence.
   * @param pointerX User's pointer position along the x axis.
   * @param pointerY User's pointer position along the y axis.
   */
  _startScrollingIfNecessary(pointerX, pointerY) {
    if (this.autoScrollDisabled) {
      return;
    }
    let scrollNode;
    let verticalScrollDirection = AutoScrollVerticalDirection.NONE;
    let horizontalScrollDirection = AutoScrollHorizontalDirection.NONE;
    this._parentPositions.positions.forEach((position, element) => {
      if (element === this._document || !position.clientRect || scrollNode) {
        return;
      }
      if (isPointerNearDomRect(position.clientRect, DROP_PROXIMITY_THRESHOLD, pointerX, pointerY)) {
        [verticalScrollDirection, horizontalScrollDirection] = getElementScrollDirections(element, position.clientRect, this._sortStrategy.direction, pointerX, pointerY);
        if (verticalScrollDirection || horizontalScrollDirection) {
          scrollNode = element;
        }
      }
    });
    if (!verticalScrollDirection && !horizontalScrollDirection) {
      const {
        width,
        height
      } = this._viewportRuler.getViewportSize();
      const domRect = {
        width,
        height,
        top: 0,
        right: width,
        bottom: height,
        left: 0
      };
      verticalScrollDirection = getVerticalScrollDirection(domRect, pointerY);
      horizontalScrollDirection = getHorizontalScrollDirection(domRect, pointerX);
      scrollNode = window;
    }
    if (scrollNode && (verticalScrollDirection !== this._verticalScrollDirection || horizontalScrollDirection !== this._horizontalScrollDirection || scrollNode !== this._scrollNode)) {
      this._verticalScrollDirection = verticalScrollDirection;
      this._horizontalScrollDirection = horizontalScrollDirection;
      this._scrollNode = scrollNode;
      if ((verticalScrollDirection || horizontalScrollDirection) && scrollNode) {
        this._ngZone.runOutsideAngular(this._startScrollInterval);
      } else {
        this._stopScrolling();
      }
    }
  }
  /** Stops any currently-running auto-scroll sequences. */
  _stopScrolling() {
    this._stopScrollTimers.next();
  }
  /** Starts the dragging sequence within the list. */
  _draggingStarted() {
    const styles = coerceElement(this.element).style;
    this.beforeStarted.next();
    this._isDragging = true;
    this._initialScrollSnap = styles.msScrollSnapType || styles.scrollSnapType || "";
    styles.scrollSnapType = styles.msScrollSnapType = "none";
    this._sortStrategy.start(this._draggables);
    this._cacheParentPositions();
    this._viewportScrollSubscription.unsubscribe();
    this._listenToScrollEvents();
  }
  /** Caches the positions of the configured scrollable parents. */
  _cacheParentPositions() {
    const element = coerceElement(this.element);
    this._parentPositions.cache(this._scrollableElements);
    this._domRect = this._parentPositions.positions.get(element).clientRect;
  }
  /** Resets the container to its initial state. */
  _reset() {
    this._isDragging = false;
    const styles = coerceElement(this.element).style;
    styles.scrollSnapType = styles.msScrollSnapType = this._initialScrollSnap;
    this._siblings.forEach((sibling) => sibling._stopReceiving(this));
    this._sortStrategy.reset();
    this._stopScrolling();
    this._viewportScrollSubscription.unsubscribe();
    this._parentPositions.clear();
  }
  /**
   * Checks whether the user's pointer is positioned over the container.
   * @param x Pointer position along the X axis.
   * @param y Pointer position along the Y axis.
   */
  _isOverContainer(x, y) {
    return this._domRect != null && isInsideClientRect(this._domRect, x, y);
  }
  /**
   * Figures out whether an item should be moved into a sibling
   * drop container, based on its current position.
   * @param item Drag item that is being moved.
   * @param x Position of the item along the X axis.
   * @param y Position of the item along the Y axis.
   */
  _getSiblingContainerFromPosition(item, x, y) {
    return this._siblings.find((sibling) => sibling._canReceive(item, x, y));
  }
  /**
   * Checks whether the drop list can receive the passed-in item.
   * @param item Item that is being dragged into the list.
   * @param x Position of the item along the X axis.
   * @param y Position of the item along the Y axis.
   */
  _canReceive(item, x, y) {
    if (!this._domRect || !isInsideClientRect(this._domRect, x, y) || !this.enterPredicate(item, this)) {
      return false;
    }
    const elementFromPoint = this._getShadowRoot().elementFromPoint(x, y);
    if (!elementFromPoint) {
      return false;
    }
    const nativeElement = coerceElement(this.element);
    return elementFromPoint === nativeElement || nativeElement.contains(elementFromPoint);
  }
  /**
   * Called by one of the connected drop lists when a dragging sequence has started.
   * @param sibling Sibling in which dragging has started.
   */
  _startReceiving(sibling, items) {
    const activeSiblings = this._activeSiblings;
    if (!activeSiblings.has(sibling) && items.every((item) => {
      return this.enterPredicate(item, this) || this._draggables.indexOf(item) > -1;
    })) {
      activeSiblings.add(sibling);
      this._cacheParentPositions();
      this._listenToScrollEvents();
      this.receivingStarted.next({
        initiator: sibling,
        receiver: this,
        items
      });
    }
  }
  /**
   * Called by a connected drop list when dragging has stopped.
   * @param sibling Sibling whose dragging has stopped.
   */
  _stopReceiving(sibling) {
    this._activeSiblings.delete(sibling);
    this._viewportScrollSubscription.unsubscribe();
    this.receivingStopped.next({
      initiator: sibling,
      receiver: this
    });
  }
  /**
   * Starts listening to scroll events on the viewport.
   * Used for updating the internal state of the list.
   */
  _listenToScrollEvents() {
    this._viewportScrollSubscription = this._dragDropRegistry.scrolled(this._getShadowRoot()).subscribe((event) => {
      if (this.isDragging()) {
        const scrollDifference = this._parentPositions.handleScroll(event);
        if (scrollDifference) {
          this._sortStrategy.updateOnScroll(scrollDifference.top, scrollDifference.left);
        }
      } else if (this.isReceiving()) {
        this._cacheParentPositions();
      }
    });
  }
  /**
   * Lazily resolves and returns the shadow root of the element. We do this in a function, rather
   * than saving it in property directly on init, because we want to resolve it as late as possible
   * in order to ensure that the element has been moved into the shadow DOM. Doing it inside the
   * constructor might be too early if the element is inside of something like `ngFor` or `ngIf`.
   */
  _getShadowRoot() {
    if (!this._cachedShadowRoot) {
      const shadowRoot = _getShadowRoot(coerceElement(this.element));
      this._cachedShadowRoot = shadowRoot || this._document;
    }
    return this._cachedShadowRoot;
  }
  /** Notifies any siblings that may potentially receive the item. */
  _notifyReceivingSiblings() {
    const draggedItems = this._sortStrategy.getActiveItemsSnapshot().filter((item) => item.isDragging());
    this._siblings.forEach((sibling) => sibling._startReceiving(this, draggedItems));
  }
};
function getVerticalScrollDirection(clientRect, pointerY) {
  const {
    top,
    bottom,
    height
  } = clientRect;
  const yThreshold = height * SCROLL_PROXIMITY_THRESHOLD;
  if (pointerY >= top - yThreshold && pointerY <= top + yThreshold) {
    return AutoScrollVerticalDirection.UP;
  } else if (pointerY >= bottom - yThreshold && pointerY <= bottom + yThreshold) {
    return AutoScrollVerticalDirection.DOWN;
  }
  return AutoScrollVerticalDirection.NONE;
}
function getHorizontalScrollDirection(clientRect, pointerX) {
  const {
    left,
    right,
    width
  } = clientRect;
  const xThreshold = width * SCROLL_PROXIMITY_THRESHOLD;
  if (pointerX >= left - xThreshold && pointerX <= left + xThreshold) {
    return AutoScrollHorizontalDirection.LEFT;
  } else if (pointerX >= right - xThreshold && pointerX <= right + xThreshold) {
    return AutoScrollHorizontalDirection.RIGHT;
  }
  return AutoScrollHorizontalDirection.NONE;
}
function getElementScrollDirections(element, clientRect, direction, pointerX, pointerY) {
  const computedVertical = getVerticalScrollDirection(clientRect, pointerY);
  const computedHorizontal = getHorizontalScrollDirection(clientRect, pointerX);
  let verticalScrollDirection = AutoScrollVerticalDirection.NONE;
  let horizontalScrollDirection = AutoScrollHorizontalDirection.NONE;
  if (computedVertical) {
    const scrollTop = element.scrollTop;
    if (computedVertical === AutoScrollVerticalDirection.UP) {
      if (scrollTop > 0) {
        verticalScrollDirection = AutoScrollVerticalDirection.UP;
      }
    } else if (element.scrollHeight - scrollTop > element.clientHeight) {
      verticalScrollDirection = AutoScrollVerticalDirection.DOWN;
    }
  }
  if (computedHorizontal) {
    const scrollLeft = element.scrollLeft;
    if (direction === "rtl") {
      if (computedHorizontal === AutoScrollHorizontalDirection.RIGHT) {
        if (scrollLeft < 0) {
          horizontalScrollDirection = AutoScrollHorizontalDirection.RIGHT;
        }
      } else if (element.scrollWidth + scrollLeft > element.clientWidth) {
        horizontalScrollDirection = AutoScrollHorizontalDirection.LEFT;
      }
    } else {
      if (computedHorizontal === AutoScrollHorizontalDirection.LEFT) {
        if (scrollLeft > 0) {
          horizontalScrollDirection = AutoScrollHorizontalDirection.LEFT;
        }
      } else if (element.scrollWidth - scrollLeft > element.clientWidth) {
        horizontalScrollDirection = AutoScrollHorizontalDirection.RIGHT;
      }
    }
  }
  return [verticalScrollDirection, horizontalScrollDirection];
}
var activeCapturingEventOptions = normalizePassiveListenerOptions({
  passive: false,
  capture: true
});
var _DragDropRegistry = class _DragDropRegistry {
  constructor(_ngZone, _document) {
    this._ngZone = _ngZone;
    this._dropInstances = /* @__PURE__ */ new Set();
    this._dragInstances = /* @__PURE__ */ new Set();
    this._activeDragInstances = [];
    this._globalListeners = /* @__PURE__ */ new Map();
    this._draggingPredicate = (item) => item.isDragging();
    this.pointerMove = new Subject();
    this.pointerUp = new Subject();
    this.scroll = new Subject();
    this._preventDefaultWhileDragging = (event) => {
      if (this._activeDragInstances.length > 0) {
        event.preventDefault();
      }
    };
    this._persistentTouchmoveListener = (event) => {
      if (this._activeDragInstances.length > 0) {
        if (this._activeDragInstances.some(this._draggingPredicate)) {
          event.preventDefault();
        }
        this.pointerMove.next(event);
      }
    };
    this._document = _document;
  }
  /** Adds a drop container to the registry. */
  registerDropContainer(drop) {
    if (!this._dropInstances.has(drop)) {
      this._dropInstances.add(drop);
    }
  }
  /** Adds a drag item instance to the registry. */
  registerDragItem(drag) {
    this._dragInstances.add(drag);
    if (this._dragInstances.size === 1) {
      this._ngZone.runOutsideAngular(() => {
        this._document.addEventListener("touchmove", this._persistentTouchmoveListener, activeCapturingEventOptions);
      });
    }
  }
  /** Removes a drop container from the registry. */
  removeDropContainer(drop) {
    this._dropInstances.delete(drop);
  }
  /** Removes a drag item instance from the registry. */
  removeDragItem(drag) {
    this._dragInstances.delete(drag);
    this.stopDragging(drag);
    if (this._dragInstances.size === 0) {
      this._document.removeEventListener("touchmove", this._persistentTouchmoveListener, activeCapturingEventOptions);
    }
  }
  /**
   * Starts the dragging sequence for a drag instance.
   * @param drag Drag instance which is being dragged.
   * @param event Event that initiated the dragging.
   */
  startDragging(drag, event) {
    if (this._activeDragInstances.indexOf(drag) > -1) {
      return;
    }
    this._activeDragInstances.push(drag);
    if (this._activeDragInstances.length === 1) {
      const isTouchEvent2 = event.type.startsWith("touch");
      this._globalListeners.set(isTouchEvent2 ? "touchend" : "mouseup", {
        handler: (e) => this.pointerUp.next(e),
        options: true
      }).set("scroll", {
        handler: (e) => this.scroll.next(e),
        // Use capturing so that we pick up scroll changes in any scrollable nodes that aren't
        // the document. See https://github.com/angular/components/issues/17144.
        options: true
      }).set("selectstart", {
        handler: this._preventDefaultWhileDragging,
        options: activeCapturingEventOptions
      });
      if (!isTouchEvent2) {
        this._globalListeners.set("mousemove", {
          handler: (e) => this.pointerMove.next(e),
          options: activeCapturingEventOptions
        });
      }
      this._ngZone.runOutsideAngular(() => {
        this._globalListeners.forEach((config, name) => {
          this._document.addEventListener(name, config.handler, config.options);
        });
      });
    }
  }
  /** Stops dragging a drag item instance. */
  stopDragging(drag) {
    const index = this._activeDragInstances.indexOf(drag);
    if (index > -1) {
      this._activeDragInstances.splice(index, 1);
      if (this._activeDragInstances.length === 0) {
        this._clearGlobalListeners();
      }
    }
  }
  /** Gets whether a drag item instance is currently being dragged. */
  isDragging(drag) {
    return this._activeDragInstances.indexOf(drag) > -1;
  }
  /**
   * Gets a stream that will emit when any element on the page is scrolled while an item is being
   * dragged.
   * @param shadowRoot Optional shadow root that the current dragging sequence started from.
   *   Top-level listeners won't pick up events coming from the shadow DOM so this parameter can
   *   be used to include an additional top-level listener at the shadow root level.
   */
  scrolled(shadowRoot) {
    const streams = [this.scroll];
    if (shadowRoot && shadowRoot !== this._document) {
      streams.push(new Observable((observer) => {
        return this._ngZone.runOutsideAngular(() => {
          const eventOptions = true;
          const callback = (event) => {
            if (this._activeDragInstances.length) {
              observer.next(event);
            }
          };
          shadowRoot.addEventListener("scroll", callback, eventOptions);
          return () => {
            shadowRoot.removeEventListener("scroll", callback, eventOptions);
          };
        });
      }));
    }
    return merge(...streams);
  }
  ngOnDestroy() {
    this._dragInstances.forEach((instance) => this.removeDragItem(instance));
    this._dropInstances.forEach((instance) => this.removeDropContainer(instance));
    this._clearGlobalListeners();
    this.pointerMove.complete();
    this.pointerUp.complete();
  }
  /** Clears out the global event listeners from the `document`. */
  _clearGlobalListeners() {
    this._globalListeners.forEach((config, name) => {
      this._document.removeEventListener(name, config.handler, config.options);
    });
    this._globalListeners.clear();
  }
};
_DragDropRegistry.ɵfac = function DragDropRegistry_Factory(t) {
  return new (t || _DragDropRegistry)(ɵɵinject(NgZone), ɵɵinject(DOCUMENT));
};
_DragDropRegistry.ɵprov = ɵɵdefineInjectable({
  token: _DragDropRegistry,
  factory: _DragDropRegistry.ɵfac,
  providedIn: "root"
});
var DragDropRegistry = _DragDropRegistry;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DragDropRegistry, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: NgZone
  }, {
    type: void 0,
    decorators: [{
      type: Inject,
      args: [DOCUMENT]
    }]
  }], null);
})();
var DEFAULT_CONFIG = {
  dragStartThreshold: 5,
  pointerDirectionChangeThreshold: 5
};
var _DragDrop = class _DragDrop {
  constructor(_document, _ngZone, _viewportRuler, _dragDropRegistry) {
    this._document = _document;
    this._ngZone = _ngZone;
    this._viewportRuler = _viewportRuler;
    this._dragDropRegistry = _dragDropRegistry;
  }
  /**
   * Turns an element into a draggable item.
   * @param element Element to which to attach the dragging functionality.
   * @param config Object used to configure the dragging behavior.
   */
  createDrag(element, config = DEFAULT_CONFIG) {
    return new DragRef(element, config, this._document, this._ngZone, this._viewportRuler, this._dragDropRegistry);
  }
  /**
   * Turns an element into a drop list.
   * @param element Element to which to attach the drop list functionality.
   */
  createDropList(element) {
    return new DropListRef(element, this._dragDropRegistry, this._document, this._ngZone, this._viewportRuler);
  }
};
_DragDrop.ɵfac = function DragDrop_Factory(t) {
  return new (t || _DragDrop)(ɵɵinject(DOCUMENT), ɵɵinject(NgZone), ɵɵinject(ViewportRuler), ɵɵinject(DragDropRegistry));
};
_DragDrop.ɵprov = ɵɵdefineInjectable({
  token: _DragDrop,
  factory: _DragDrop.ɵfac,
  providedIn: "root"
});
var DragDrop = _DragDrop;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DragDrop, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: void 0,
    decorators: [{
      type: Inject,
      args: [DOCUMENT]
    }]
  }, {
    type: NgZone
  }, {
    type: ViewportRuler
  }, {
    type: DragDropRegistry
  }], null);
})();
var CDK_DRAG_PARENT = new InjectionToken("CDK_DRAG_PARENT");
function assertElementNode(node, name) {
  if (node.nodeType !== 1) {
    throw Error(`${name} must be attached to an element node. Currently attached to "${node.nodeName}".`);
  }
}
var CDK_DRAG_HANDLE = new InjectionToken("CdkDragHandle");
var _CdkDragHandle = class _CdkDragHandle {
  /** Whether starting to drag through this handle is disabled. */
  get disabled() {
    return this._disabled;
  }
  set disabled(value) {
    this._disabled = value;
    this._stateChanges.next(this);
  }
  constructor(element, _parentDrag) {
    this.element = element;
    this._parentDrag = _parentDrag;
    this._stateChanges = new Subject();
    this._disabled = false;
    if (typeof ngDevMode === "undefined" || ngDevMode) {
      assertElementNode(element.nativeElement, "cdkDragHandle");
    }
    _parentDrag?._addHandle(this);
  }
  ngOnDestroy() {
    this._parentDrag?._removeHandle(this);
    this._stateChanges.complete();
  }
};
_CdkDragHandle.ɵfac = function CdkDragHandle_Factory(t) {
  return new (t || _CdkDragHandle)(ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(CDK_DRAG_PARENT, 12));
};
_CdkDragHandle.ɵdir = ɵɵdefineDirective({
  type: _CdkDragHandle,
  selectors: [["", "cdkDragHandle", ""]],
  hostAttrs: [1, "cdk-drag-handle"],
  inputs: {
    disabled: [InputFlags.HasDecoratorInputTransform, "cdkDragHandleDisabled", "disabled", booleanAttribute]
  },
  standalone: true,
  features: [ɵɵProvidersFeature([{
    provide: CDK_DRAG_HANDLE,
    useExisting: _CdkDragHandle
  }]), ɵɵInputTransformsFeature]
});
var CdkDragHandle = _CdkDragHandle;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CdkDragHandle, [{
    type: Directive,
    args: [{
      selector: "[cdkDragHandle]",
      standalone: true,
      host: {
        "class": "cdk-drag-handle"
      },
      providers: [{
        provide: CDK_DRAG_HANDLE,
        useExisting: CdkDragHandle
      }]
    }]
  }], () => [{
    type: ElementRef
  }, {
    type: void 0,
    decorators: [{
      type: Inject,
      args: [CDK_DRAG_PARENT]
    }, {
      type: Optional
    }, {
      type: SkipSelf
    }]
  }], {
    disabled: [{
      type: Input,
      args: [{
        alias: "cdkDragHandleDisabled",
        transform: booleanAttribute
      }]
    }]
  });
})();
var CDK_DRAG_CONFIG = new InjectionToken("CDK_DRAG_CONFIG");
var DRAG_HOST_CLASS = "cdk-drag";
var CDK_DROP_LIST = new InjectionToken("CdkDropList");
var _CdkDrag = class _CdkDrag {
  /** Whether starting to drag this element is disabled. */
  get disabled() {
    return this._disabled || this.dropContainer && this.dropContainer.disabled;
  }
  set disabled(value) {
    this._disabled = value;
    this._dragRef.disabled = this._disabled;
  }
  constructor(element, dropContainer, _document, _ngZone, _viewContainerRef, config, _dir, dragDrop, _changeDetectorRef, _selfHandle, _parentDrag) {
    this.element = element;
    this.dropContainer = dropContainer;
    this._ngZone = _ngZone;
    this._viewContainerRef = _viewContainerRef;
    this._dir = _dir;
    this._changeDetectorRef = _changeDetectorRef;
    this._selfHandle = _selfHandle;
    this._parentDrag = _parentDrag;
    this._destroyed = new Subject();
    this._handles = new BehaviorSubject([]);
    this.started = new EventEmitter();
    this.released = new EventEmitter();
    this.ended = new EventEmitter();
    this.entered = new EventEmitter();
    this.exited = new EventEmitter();
    this.dropped = new EventEmitter();
    this.moved = new Observable((observer) => {
      const subscription = this._dragRef.moved.pipe(map((movedEvent) => ({
        source: this,
        pointerPosition: movedEvent.pointerPosition,
        event: movedEvent.event,
        delta: movedEvent.delta,
        distance: movedEvent.distance
      }))).subscribe(observer);
      return () => {
        subscription.unsubscribe();
      };
    });
    this._dragRef = dragDrop.createDrag(element, {
      dragStartThreshold: config && config.dragStartThreshold != null ? config.dragStartThreshold : 5,
      pointerDirectionChangeThreshold: config && config.pointerDirectionChangeThreshold != null ? config.pointerDirectionChangeThreshold : 5,
      zIndex: config?.zIndex
    });
    this._dragRef.data = this;
    _CdkDrag._dragInstances.push(this);
    if (config) {
      this._assignDefaults(config);
    }
    if (dropContainer) {
      this._dragRef._withDropContainer(dropContainer._dropListRef);
      dropContainer.addItem(this);
    }
    this._syncInputs(this._dragRef);
    this._handleEvents(this._dragRef);
  }
  /**
   * Returns the element that is being used as a placeholder
   * while the current element is being dragged.
   */
  getPlaceholderElement() {
    return this._dragRef.getPlaceholderElement();
  }
  /** Returns the root draggable element. */
  getRootElement() {
    return this._dragRef.getRootElement();
  }
  /** Resets a standalone drag item to its initial position. */
  reset() {
    this._dragRef.reset();
  }
  /**
   * Gets the pixel coordinates of the draggable outside of a drop container.
   */
  getFreeDragPosition() {
    return this._dragRef.getFreeDragPosition();
  }
  /**
   * Sets the current position in pixels the draggable outside of a drop container.
   * @param value New position to be set.
   */
  setFreeDragPosition(value) {
    this._dragRef.setFreeDragPosition(value);
  }
  ngAfterViewInit() {
    this._ngZone.runOutsideAngular(() => {
      this._ngZone.onStable.pipe(take(1), takeUntil(this._destroyed)).subscribe(() => {
        this._updateRootElement();
        this._setupHandlesListener();
        if (this.freeDragPosition) {
          this._dragRef.setFreeDragPosition(this.freeDragPosition);
        }
      });
    });
  }
  ngOnChanges(changes) {
    const rootSelectorChange = changes["rootElementSelector"];
    const positionChange = changes["freeDragPosition"];
    if (rootSelectorChange && !rootSelectorChange.firstChange) {
      this._updateRootElement();
    }
    if (positionChange && !positionChange.firstChange && this.freeDragPosition) {
      this._dragRef.setFreeDragPosition(this.freeDragPosition);
    }
  }
  ngOnDestroy() {
    if (this.dropContainer) {
      this.dropContainer.removeItem(this);
    }
    const index = _CdkDrag._dragInstances.indexOf(this);
    if (index > -1) {
      _CdkDrag._dragInstances.splice(index, 1);
    }
    this._ngZone.runOutsideAngular(() => {
      this._handles.complete();
      this._destroyed.next();
      this._destroyed.complete();
      this._dragRef.dispose();
    });
  }
  _addHandle(handle) {
    const handles = this._handles.getValue();
    handles.push(handle);
    this._handles.next(handles);
  }
  _removeHandle(handle) {
    const handles = this._handles.getValue();
    const index = handles.indexOf(handle);
    if (index > -1) {
      handles.splice(index, 1);
      this._handles.next(handles);
    }
  }
  _setPreviewTemplate(preview) {
    this._previewTemplate = preview;
  }
  _resetPreviewTemplate(preview) {
    if (preview === this._previewTemplate) {
      this._previewTemplate = null;
    }
  }
  _setPlaceholderTemplate(placeholder) {
    this._placeholderTemplate = placeholder;
  }
  _resetPlaceholderTemplate(placeholder) {
    if (placeholder === this._placeholderTemplate) {
      this._placeholderTemplate = null;
    }
  }
  /** Syncs the root element with the `DragRef`. */
  _updateRootElement() {
    const element = this.element.nativeElement;
    let rootElement = element;
    if (this.rootElementSelector) {
      rootElement = element.closest !== void 0 ? element.closest(this.rootElementSelector) : (
        // Comment tag doesn't have closest method, so use parent's one.
        element.parentElement?.closest(this.rootElementSelector)
      );
    }
    if (rootElement && (typeof ngDevMode === "undefined" || ngDevMode)) {
      assertElementNode(rootElement, "cdkDrag");
    }
    this._dragRef.withRootElement(rootElement || element);
  }
  /** Gets the boundary element, based on the `boundaryElement` value. */
  _getBoundaryElement() {
    const boundary = this.boundaryElement;
    if (!boundary) {
      return null;
    }
    if (typeof boundary === "string") {
      return this.element.nativeElement.closest(boundary);
    }
    return coerceElement(boundary);
  }
  /** Syncs the inputs of the CdkDrag with the options of the underlying DragRef. */
  _syncInputs(ref) {
    ref.beforeStarted.subscribe(() => {
      if (!ref.isDragging()) {
        const dir = this._dir;
        const dragStartDelay = this.dragStartDelay;
        const placeholder = this._placeholderTemplate ? {
          template: this._placeholderTemplate.templateRef,
          context: this._placeholderTemplate.data,
          viewContainer: this._viewContainerRef
        } : null;
        const preview = this._previewTemplate ? {
          template: this._previewTemplate.templateRef,
          context: this._previewTemplate.data,
          matchSize: this._previewTemplate.matchSize,
          viewContainer: this._viewContainerRef
        } : null;
        ref.disabled = this.disabled;
        ref.lockAxis = this.lockAxis;
        ref.dragStartDelay = typeof dragStartDelay === "object" && dragStartDelay ? dragStartDelay : coerceNumberProperty(dragStartDelay);
        ref.constrainPosition = this.constrainPosition;
        ref.previewClass = this.previewClass;
        ref.withBoundaryElement(this._getBoundaryElement()).withPlaceholderTemplate(placeholder).withPreviewTemplate(preview).withPreviewContainer(this.previewContainer || "global");
        if (dir) {
          ref.withDirection(dir.value);
        }
      }
    });
    ref.beforeStarted.pipe(take(1)).subscribe(() => {
      if (this._parentDrag) {
        ref.withParent(this._parentDrag._dragRef);
        return;
      }
      let parent = this.element.nativeElement.parentElement;
      while (parent) {
        if (parent.classList.contains(DRAG_HOST_CLASS)) {
          ref.withParent(_CdkDrag._dragInstances.find((drag) => {
            return drag.element.nativeElement === parent;
          })?._dragRef || null);
          break;
        }
        parent = parent.parentElement;
      }
    });
  }
  /** Handles the events from the underlying `DragRef`. */
  _handleEvents(ref) {
    ref.started.subscribe((startEvent) => {
      this.started.emit({
        source: this,
        event: startEvent.event
      });
      this._changeDetectorRef.markForCheck();
    });
    ref.released.subscribe((releaseEvent) => {
      this.released.emit({
        source: this,
        event: releaseEvent.event
      });
    });
    ref.ended.subscribe((endEvent) => {
      this.ended.emit({
        source: this,
        distance: endEvent.distance,
        dropPoint: endEvent.dropPoint,
        event: endEvent.event
      });
      this._changeDetectorRef.markForCheck();
    });
    ref.entered.subscribe((enterEvent) => {
      this.entered.emit({
        container: enterEvent.container.data,
        item: this,
        currentIndex: enterEvent.currentIndex
      });
    });
    ref.exited.subscribe((exitEvent) => {
      this.exited.emit({
        container: exitEvent.container.data,
        item: this
      });
    });
    ref.dropped.subscribe((dropEvent) => {
      this.dropped.emit({
        previousIndex: dropEvent.previousIndex,
        currentIndex: dropEvent.currentIndex,
        previousContainer: dropEvent.previousContainer.data,
        container: dropEvent.container.data,
        isPointerOverContainer: dropEvent.isPointerOverContainer,
        item: this,
        distance: dropEvent.distance,
        dropPoint: dropEvent.dropPoint,
        event: dropEvent.event
      });
    });
  }
  /** Assigns the default input values based on a provided config object. */
  _assignDefaults(config) {
    const {
      lockAxis,
      dragStartDelay,
      constrainPosition,
      previewClass,
      boundaryElement,
      draggingDisabled,
      rootElementSelector,
      previewContainer
    } = config;
    this.disabled = draggingDisabled == null ? false : draggingDisabled;
    this.dragStartDelay = dragStartDelay || 0;
    if (lockAxis) {
      this.lockAxis = lockAxis;
    }
    if (constrainPosition) {
      this.constrainPosition = constrainPosition;
    }
    if (previewClass) {
      this.previewClass = previewClass;
    }
    if (boundaryElement) {
      this.boundaryElement = boundaryElement;
    }
    if (rootElementSelector) {
      this.rootElementSelector = rootElementSelector;
    }
    if (previewContainer) {
      this.previewContainer = previewContainer;
    }
  }
  /** Sets up the listener that syncs the handles with the drag ref. */
  _setupHandlesListener() {
    this._handles.pipe(
      // Sync the new handles with the DragRef.
      tap((handles) => {
        const handleElements = handles.map((handle) => handle.element);
        if (this._selfHandle && this.rootElementSelector) {
          handleElements.push(this.element);
        }
        this._dragRef.withHandles(handleElements);
      }),
      // Listen if the state of any of the handles changes.
      switchMap((handles) => {
        return merge(...handles.map((item) => item._stateChanges.pipe(startWith(item))));
      }),
      takeUntil(this._destroyed)
    ).subscribe((handleInstance) => {
      const dragRef = this._dragRef;
      const handle = handleInstance.element.nativeElement;
      handleInstance.disabled ? dragRef.disableHandle(handle) : dragRef.enableHandle(handle);
    });
  }
};
_CdkDrag._dragInstances = [];
_CdkDrag.ɵfac = function CdkDrag_Factory(t) {
  return new (t || _CdkDrag)(ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(CDK_DROP_LIST, 12), ɵɵdirectiveInject(DOCUMENT), ɵɵdirectiveInject(NgZone), ɵɵdirectiveInject(ViewContainerRef), ɵɵdirectiveInject(CDK_DRAG_CONFIG, 8), ɵɵdirectiveInject(Directionality, 8), ɵɵdirectiveInject(DragDrop), ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(CDK_DRAG_HANDLE, 10), ɵɵdirectiveInject(CDK_DRAG_PARENT, 12));
};
_CdkDrag.ɵdir = ɵɵdefineDirective({
  type: _CdkDrag,
  selectors: [["", "cdkDrag", ""]],
  hostAttrs: [1, "cdk-drag"],
  hostVars: 4,
  hostBindings: function CdkDrag_HostBindings(rf, ctx) {
    if (rf & 2) {
      ɵɵclassProp("cdk-drag-disabled", ctx.disabled)("cdk-drag-dragging", ctx._dragRef.isDragging());
    }
  },
  inputs: {
    data: [InputFlags.None, "cdkDragData", "data"],
    lockAxis: [InputFlags.None, "cdkDragLockAxis", "lockAxis"],
    rootElementSelector: [InputFlags.None, "cdkDragRootElement", "rootElementSelector"],
    boundaryElement: [InputFlags.None, "cdkDragBoundary", "boundaryElement"],
    dragStartDelay: [InputFlags.None, "cdkDragStartDelay", "dragStartDelay"],
    freeDragPosition: [InputFlags.None, "cdkDragFreeDragPosition", "freeDragPosition"],
    disabled: [InputFlags.HasDecoratorInputTransform, "cdkDragDisabled", "disabled", booleanAttribute],
    constrainPosition: [InputFlags.None, "cdkDragConstrainPosition", "constrainPosition"],
    previewClass: [InputFlags.None, "cdkDragPreviewClass", "previewClass"],
    previewContainer: [InputFlags.None, "cdkDragPreviewContainer", "previewContainer"]
  },
  outputs: {
    started: "cdkDragStarted",
    released: "cdkDragReleased",
    ended: "cdkDragEnded",
    entered: "cdkDragEntered",
    exited: "cdkDragExited",
    dropped: "cdkDragDropped",
    moved: "cdkDragMoved"
  },
  exportAs: ["cdkDrag"],
  standalone: true,
  features: [ɵɵProvidersFeature([{
    provide: CDK_DRAG_PARENT,
    useExisting: _CdkDrag
  }]), ɵɵInputTransformsFeature, ɵɵNgOnChangesFeature]
});
var CdkDrag = _CdkDrag;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CdkDrag, [{
    type: Directive,
    args: [{
      selector: "[cdkDrag]",
      exportAs: "cdkDrag",
      standalone: true,
      host: {
        "class": DRAG_HOST_CLASS,
        "[class.cdk-drag-disabled]": "disabled",
        "[class.cdk-drag-dragging]": "_dragRef.isDragging()"
      },
      providers: [{
        provide: CDK_DRAG_PARENT,
        useExisting: CdkDrag
      }]
    }]
  }], () => [{
    type: ElementRef
  }, {
    type: void 0,
    decorators: [{
      type: Inject,
      args: [CDK_DROP_LIST]
    }, {
      type: Optional
    }, {
      type: SkipSelf
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Inject,
      args: [DOCUMENT]
    }]
  }, {
    type: NgZone
  }, {
    type: ViewContainerRef
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [CDK_DRAG_CONFIG]
    }]
  }, {
    type: Directionality,
    decorators: [{
      type: Optional
    }]
  }, {
    type: DragDrop
  }, {
    type: ChangeDetectorRef
  }, {
    type: CdkDragHandle,
    decorators: [{
      type: Optional
    }, {
      type: Self
    }, {
      type: Inject,
      args: [CDK_DRAG_HANDLE]
    }]
  }, {
    type: CdkDrag,
    decorators: [{
      type: Optional
    }, {
      type: SkipSelf
    }, {
      type: Inject,
      args: [CDK_DRAG_PARENT]
    }]
  }], {
    data: [{
      type: Input,
      args: ["cdkDragData"]
    }],
    lockAxis: [{
      type: Input,
      args: ["cdkDragLockAxis"]
    }],
    rootElementSelector: [{
      type: Input,
      args: ["cdkDragRootElement"]
    }],
    boundaryElement: [{
      type: Input,
      args: ["cdkDragBoundary"]
    }],
    dragStartDelay: [{
      type: Input,
      args: ["cdkDragStartDelay"]
    }],
    freeDragPosition: [{
      type: Input,
      args: ["cdkDragFreeDragPosition"]
    }],
    disabled: [{
      type: Input,
      args: [{
        alias: "cdkDragDisabled",
        transform: booleanAttribute
      }]
    }],
    constrainPosition: [{
      type: Input,
      args: ["cdkDragConstrainPosition"]
    }],
    previewClass: [{
      type: Input,
      args: ["cdkDragPreviewClass"]
    }],
    previewContainer: [{
      type: Input,
      args: ["cdkDragPreviewContainer"]
    }],
    started: [{
      type: Output,
      args: ["cdkDragStarted"]
    }],
    released: [{
      type: Output,
      args: ["cdkDragReleased"]
    }],
    ended: [{
      type: Output,
      args: ["cdkDragEnded"]
    }],
    entered: [{
      type: Output,
      args: ["cdkDragEntered"]
    }],
    exited: [{
      type: Output,
      args: ["cdkDragExited"]
    }],
    dropped: [{
      type: Output,
      args: ["cdkDragDropped"]
    }],
    moved: [{
      type: Output,
      args: ["cdkDragMoved"]
    }]
  });
})();
var CDK_DROP_LIST_GROUP = new InjectionToken("CdkDropListGroup");
var _CdkDropListGroup = class _CdkDropListGroup {
  constructor() {
    this._items = /* @__PURE__ */ new Set();
    this.disabled = false;
  }
  ngOnDestroy() {
    this._items.clear();
  }
};
_CdkDropListGroup.ɵfac = function CdkDropListGroup_Factory(t) {
  return new (t || _CdkDropListGroup)();
};
_CdkDropListGroup.ɵdir = ɵɵdefineDirective({
  type: _CdkDropListGroup,
  selectors: [["", "cdkDropListGroup", ""]],
  inputs: {
    disabled: [InputFlags.HasDecoratorInputTransform, "cdkDropListGroupDisabled", "disabled", booleanAttribute]
  },
  exportAs: ["cdkDropListGroup"],
  standalone: true,
  features: [ɵɵProvidersFeature([{
    provide: CDK_DROP_LIST_GROUP,
    useExisting: _CdkDropListGroup
  }]), ɵɵInputTransformsFeature]
});
var CdkDropListGroup = _CdkDropListGroup;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CdkDropListGroup, [{
    type: Directive,
    args: [{
      selector: "[cdkDropListGroup]",
      exportAs: "cdkDropListGroup",
      standalone: true,
      providers: [{
        provide: CDK_DROP_LIST_GROUP,
        useExisting: CdkDropListGroup
      }]
    }]
  }], null, {
    disabled: [{
      type: Input,
      args: [{
        alias: "cdkDropListGroupDisabled",
        transform: booleanAttribute
      }]
    }]
  });
})();
var _uniqueIdCounter = 0;
var _CdkDropList = class _CdkDropList {
  /** Whether starting a dragging sequence from this container is disabled. */
  get disabled() {
    return this._disabled || !!this._group && this._group.disabled;
  }
  set disabled(value) {
    this._dropListRef.disabled = this._disabled = value;
  }
  constructor(element, dragDrop, _changeDetectorRef, _scrollDispatcher, _dir, _group, config) {
    this.element = element;
    this._changeDetectorRef = _changeDetectorRef;
    this._scrollDispatcher = _scrollDispatcher;
    this._dir = _dir;
    this._group = _group;
    this._destroyed = new Subject();
    this.connectedTo = [];
    this.id = `cdk-drop-list-${_uniqueIdCounter++}`;
    this.enterPredicate = () => true;
    this.sortPredicate = () => true;
    this.dropped = new EventEmitter();
    this.entered = new EventEmitter();
    this.exited = new EventEmitter();
    this.sorted = new EventEmitter();
    this._unsortedItems = /* @__PURE__ */ new Set();
    if (typeof ngDevMode === "undefined" || ngDevMode) {
      assertElementNode(element.nativeElement, "cdkDropList");
    }
    this._dropListRef = dragDrop.createDropList(element);
    this._dropListRef.data = this;
    if (config) {
      this._assignDefaults(config);
    }
    this._dropListRef.enterPredicate = (drag, drop) => {
      return this.enterPredicate(drag.data, drop.data);
    };
    this._dropListRef.sortPredicate = (index, drag, drop) => {
      return this.sortPredicate(index, drag.data, drop.data);
    };
    this._setupInputSyncSubscription(this._dropListRef);
    this._handleEvents(this._dropListRef);
    _CdkDropList._dropLists.push(this);
    if (_group) {
      _group._items.add(this);
    }
  }
  /** Registers an items with the drop list. */
  addItem(item) {
    this._unsortedItems.add(item);
    if (this._dropListRef.isDragging()) {
      this._syncItemsWithRef();
    }
  }
  /** Removes an item from the drop list. */
  removeItem(item) {
    this._unsortedItems.delete(item);
    if (this._dropListRef.isDragging()) {
      this._syncItemsWithRef();
    }
  }
  /** Gets the registered items in the list, sorted by their position in the DOM. */
  getSortedItems() {
    return Array.from(this._unsortedItems).sort((a, b) => {
      const documentPosition = a._dragRef.getVisibleElement().compareDocumentPosition(b._dragRef.getVisibleElement());
      return documentPosition & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
    });
  }
  ngOnDestroy() {
    const index = _CdkDropList._dropLists.indexOf(this);
    if (index > -1) {
      _CdkDropList._dropLists.splice(index, 1);
    }
    if (this._group) {
      this._group._items.delete(this);
    }
    this._unsortedItems.clear();
    this._dropListRef.dispose();
    this._destroyed.next();
    this._destroyed.complete();
  }
  /** Syncs the inputs of the CdkDropList with the options of the underlying DropListRef. */
  _setupInputSyncSubscription(ref) {
    if (this._dir) {
      this._dir.change.pipe(startWith(this._dir.value), takeUntil(this._destroyed)).subscribe((value) => ref.withDirection(value));
    }
    ref.beforeStarted.subscribe(() => {
      const siblings = coerceArray(this.connectedTo).map((drop) => {
        if (typeof drop === "string") {
          const correspondingDropList = _CdkDropList._dropLists.find((list) => list.id === drop);
          if (!correspondingDropList && (typeof ngDevMode === "undefined" || ngDevMode)) {
            console.warn(`CdkDropList could not find connected drop list with id "${drop}"`);
          }
          return correspondingDropList;
        }
        return drop;
      });
      if (this._group) {
        this._group._items.forEach((drop) => {
          if (siblings.indexOf(drop) === -1) {
            siblings.push(drop);
          }
        });
      }
      if (!this._scrollableParentsResolved) {
        const scrollableParents = this._scrollDispatcher.getAncestorScrollContainers(this.element).map((scrollable) => scrollable.getElementRef().nativeElement);
        this._dropListRef.withScrollableParents(scrollableParents);
        this._scrollableParentsResolved = true;
      }
      ref.disabled = this.disabled;
      ref.lockAxis = this.lockAxis;
      ref.sortingDisabled = this.sortingDisabled;
      ref.autoScrollDisabled = this.autoScrollDisabled;
      ref.autoScrollStep = coerceNumberProperty(this.autoScrollStep, 2);
      ref.connectedTo(siblings.filter((drop) => drop && drop !== this).map((list) => list._dropListRef)).withOrientation(this.orientation);
    });
  }
  /** Handles events from the underlying DropListRef. */
  _handleEvents(ref) {
    ref.beforeStarted.subscribe(() => {
      this._syncItemsWithRef();
      this._changeDetectorRef.markForCheck();
    });
    ref.entered.subscribe((event) => {
      this.entered.emit({
        container: this,
        item: event.item.data,
        currentIndex: event.currentIndex
      });
    });
    ref.exited.subscribe((event) => {
      this.exited.emit({
        container: this,
        item: event.item.data
      });
      this._changeDetectorRef.markForCheck();
    });
    ref.sorted.subscribe((event) => {
      this.sorted.emit({
        previousIndex: event.previousIndex,
        currentIndex: event.currentIndex,
        container: this,
        item: event.item.data
      });
    });
    ref.dropped.subscribe((dropEvent) => {
      this.dropped.emit({
        previousIndex: dropEvent.previousIndex,
        currentIndex: dropEvent.currentIndex,
        previousContainer: dropEvent.previousContainer.data,
        container: dropEvent.container.data,
        item: dropEvent.item.data,
        isPointerOverContainer: dropEvent.isPointerOverContainer,
        distance: dropEvent.distance,
        dropPoint: dropEvent.dropPoint,
        event: dropEvent.event
      });
      this._changeDetectorRef.markForCheck();
    });
    merge(ref.receivingStarted, ref.receivingStopped).subscribe(() => this._changeDetectorRef.markForCheck());
  }
  /** Assigns the default input values based on a provided config object. */
  _assignDefaults(config) {
    const {
      lockAxis,
      draggingDisabled,
      sortingDisabled,
      listAutoScrollDisabled,
      listOrientation
    } = config;
    this.disabled = draggingDisabled == null ? false : draggingDisabled;
    this.sortingDisabled = sortingDisabled == null ? false : sortingDisabled;
    this.autoScrollDisabled = listAutoScrollDisabled == null ? false : listAutoScrollDisabled;
    this.orientation = listOrientation || "vertical";
    if (lockAxis) {
      this.lockAxis = lockAxis;
    }
  }
  /** Syncs up the registered drag items with underlying drop list ref. */
  _syncItemsWithRef() {
    this._dropListRef.withItems(this.getSortedItems().map((item) => item._dragRef));
  }
};
_CdkDropList._dropLists = [];
_CdkDropList.ɵfac = function CdkDropList_Factory(t) {
  return new (t || _CdkDropList)(ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(DragDrop), ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ScrollDispatcher), ɵɵdirectiveInject(Directionality, 8), ɵɵdirectiveInject(CDK_DROP_LIST_GROUP, 12), ɵɵdirectiveInject(CDK_DRAG_CONFIG, 8));
};
_CdkDropList.ɵdir = ɵɵdefineDirective({
  type: _CdkDropList,
  selectors: [["", "cdkDropList", ""], ["cdk-drop-list"]],
  hostAttrs: [1, "cdk-drop-list"],
  hostVars: 7,
  hostBindings: function CdkDropList_HostBindings(rf, ctx) {
    if (rf & 2) {
      ɵɵattribute("id", ctx.id);
      ɵɵclassProp("cdk-drop-list-disabled", ctx.disabled)("cdk-drop-list-dragging", ctx._dropListRef.isDragging())("cdk-drop-list-receiving", ctx._dropListRef.isReceiving());
    }
  },
  inputs: {
    connectedTo: [InputFlags.None, "cdkDropListConnectedTo", "connectedTo"],
    data: [InputFlags.None, "cdkDropListData", "data"],
    orientation: [InputFlags.None, "cdkDropListOrientation", "orientation"],
    id: "id",
    lockAxis: [InputFlags.None, "cdkDropListLockAxis", "lockAxis"],
    disabled: [InputFlags.HasDecoratorInputTransform, "cdkDropListDisabled", "disabled", booleanAttribute],
    sortingDisabled: [InputFlags.HasDecoratorInputTransform, "cdkDropListSortingDisabled", "sortingDisabled", booleanAttribute],
    enterPredicate: [InputFlags.None, "cdkDropListEnterPredicate", "enterPredicate"],
    sortPredicate: [InputFlags.None, "cdkDropListSortPredicate", "sortPredicate"],
    autoScrollDisabled: [InputFlags.HasDecoratorInputTransform, "cdkDropListAutoScrollDisabled", "autoScrollDisabled", booleanAttribute],
    autoScrollStep: [InputFlags.None, "cdkDropListAutoScrollStep", "autoScrollStep"]
  },
  outputs: {
    dropped: "cdkDropListDropped",
    entered: "cdkDropListEntered",
    exited: "cdkDropListExited",
    sorted: "cdkDropListSorted"
  },
  exportAs: ["cdkDropList"],
  standalone: true,
  features: [ɵɵProvidersFeature([
    // Prevent child drop lists from picking up the same group as their parent.
    {
      provide: CDK_DROP_LIST_GROUP,
      useValue: void 0
    },
    {
      provide: CDK_DROP_LIST,
      useExisting: _CdkDropList
    }
  ]), ɵɵInputTransformsFeature]
});
var CdkDropList = _CdkDropList;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CdkDropList, [{
    type: Directive,
    args: [{
      selector: "[cdkDropList], cdk-drop-list",
      exportAs: "cdkDropList",
      standalone: true,
      providers: [
        // Prevent child drop lists from picking up the same group as their parent.
        {
          provide: CDK_DROP_LIST_GROUP,
          useValue: void 0
        },
        {
          provide: CDK_DROP_LIST,
          useExisting: CdkDropList
        }
      ],
      host: {
        "class": "cdk-drop-list",
        "[attr.id]": "id",
        "[class.cdk-drop-list-disabled]": "disabled",
        "[class.cdk-drop-list-dragging]": "_dropListRef.isDragging()",
        "[class.cdk-drop-list-receiving]": "_dropListRef.isReceiving()"
      }
    }]
  }], () => [{
    type: ElementRef
  }, {
    type: DragDrop
  }, {
    type: ChangeDetectorRef
  }, {
    type: ScrollDispatcher
  }, {
    type: Directionality,
    decorators: [{
      type: Optional
    }]
  }, {
    type: CdkDropListGroup,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [CDK_DROP_LIST_GROUP]
    }, {
      type: SkipSelf
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [CDK_DRAG_CONFIG]
    }]
  }], {
    connectedTo: [{
      type: Input,
      args: ["cdkDropListConnectedTo"]
    }],
    data: [{
      type: Input,
      args: ["cdkDropListData"]
    }],
    orientation: [{
      type: Input,
      args: ["cdkDropListOrientation"]
    }],
    id: [{
      type: Input
    }],
    lockAxis: [{
      type: Input,
      args: ["cdkDropListLockAxis"]
    }],
    disabled: [{
      type: Input,
      args: [{
        alias: "cdkDropListDisabled",
        transform: booleanAttribute
      }]
    }],
    sortingDisabled: [{
      type: Input,
      args: [{
        alias: "cdkDropListSortingDisabled",
        transform: booleanAttribute
      }]
    }],
    enterPredicate: [{
      type: Input,
      args: ["cdkDropListEnterPredicate"]
    }],
    sortPredicate: [{
      type: Input,
      args: ["cdkDropListSortPredicate"]
    }],
    autoScrollDisabled: [{
      type: Input,
      args: [{
        alias: "cdkDropListAutoScrollDisabled",
        transform: booleanAttribute
      }]
    }],
    autoScrollStep: [{
      type: Input,
      args: ["cdkDropListAutoScrollStep"]
    }],
    dropped: [{
      type: Output,
      args: ["cdkDropListDropped"]
    }],
    entered: [{
      type: Output,
      args: ["cdkDropListEntered"]
    }],
    exited: [{
      type: Output,
      args: ["cdkDropListExited"]
    }],
    sorted: [{
      type: Output,
      args: ["cdkDropListSorted"]
    }]
  });
})();
var CDK_DRAG_PREVIEW = new InjectionToken("CdkDragPreview");
var _CdkDragPreview = class _CdkDragPreview {
  constructor(templateRef) {
    this.templateRef = templateRef;
    this._drag = inject(CDK_DRAG_PARENT, {
      optional: true
    });
    this.matchSize = false;
    this._drag?._setPreviewTemplate(this);
  }
  ngOnDestroy() {
    this._drag?._resetPreviewTemplate(this);
  }
};
_CdkDragPreview.ɵfac = function CdkDragPreview_Factory(t) {
  return new (t || _CdkDragPreview)(ɵɵdirectiveInject(TemplateRef));
};
_CdkDragPreview.ɵdir = ɵɵdefineDirective({
  type: _CdkDragPreview,
  selectors: [["ng-template", "cdkDragPreview", ""]],
  inputs: {
    data: "data",
    matchSize: [InputFlags.HasDecoratorInputTransform, "matchSize", "matchSize", booleanAttribute]
  },
  standalone: true,
  features: [ɵɵProvidersFeature([{
    provide: CDK_DRAG_PREVIEW,
    useExisting: _CdkDragPreview
  }]), ɵɵInputTransformsFeature]
});
var CdkDragPreview = _CdkDragPreview;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CdkDragPreview, [{
    type: Directive,
    args: [{
      selector: "ng-template[cdkDragPreview]",
      standalone: true,
      providers: [{
        provide: CDK_DRAG_PREVIEW,
        useExisting: CdkDragPreview
      }]
    }]
  }], () => [{
    type: TemplateRef
  }], {
    data: [{
      type: Input
    }],
    matchSize: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }]
  });
})();
var CDK_DRAG_PLACEHOLDER = new InjectionToken("CdkDragPlaceholder");
var _CdkDragPlaceholder = class _CdkDragPlaceholder {
  constructor(templateRef) {
    this.templateRef = templateRef;
    this._drag = inject(CDK_DRAG_PARENT, {
      optional: true
    });
    this._drag?._setPlaceholderTemplate(this);
  }
  ngOnDestroy() {
    this._drag?._resetPlaceholderTemplate(this);
  }
};
_CdkDragPlaceholder.ɵfac = function CdkDragPlaceholder_Factory(t) {
  return new (t || _CdkDragPlaceholder)(ɵɵdirectiveInject(TemplateRef));
};
_CdkDragPlaceholder.ɵdir = ɵɵdefineDirective({
  type: _CdkDragPlaceholder,
  selectors: [["ng-template", "cdkDragPlaceholder", ""]],
  inputs: {
    data: "data"
  },
  standalone: true,
  features: [ɵɵProvidersFeature([{
    provide: CDK_DRAG_PLACEHOLDER,
    useExisting: _CdkDragPlaceholder
  }])]
});
var CdkDragPlaceholder = _CdkDragPlaceholder;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CdkDragPlaceholder, [{
    type: Directive,
    args: [{
      selector: "ng-template[cdkDragPlaceholder]",
      standalone: true,
      providers: [{
        provide: CDK_DRAG_PLACEHOLDER,
        useExisting: CdkDragPlaceholder
      }]
    }]
  }], () => [{
    type: TemplateRef
  }], {
    data: [{
      type: Input
    }]
  });
})();
var DRAG_DROP_DIRECTIVES = [CdkDropList, CdkDropListGroup, CdkDrag, CdkDragHandle, CdkDragPreview, CdkDragPlaceholder];
var _DragDropModule = class _DragDropModule {
};
_DragDropModule.ɵfac = function DragDropModule_Factory(t) {
  return new (t || _DragDropModule)();
};
_DragDropModule.ɵmod = ɵɵdefineNgModule({
  type: _DragDropModule,
  imports: [CdkDropList, CdkDropListGroup, CdkDrag, CdkDragHandle, CdkDragPreview, CdkDragPlaceholder],
  exports: [CdkScrollableModule, CdkDropList, CdkDropListGroup, CdkDrag, CdkDragHandle, CdkDragPreview, CdkDragPlaceholder]
});
_DragDropModule.ɵinj = ɵɵdefineInjector({
  providers: [DragDrop],
  imports: [CdkScrollableModule]
});
var DragDropModule = _DragDropModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DragDropModule, [{
    type: NgModule,
    args: [{
      imports: DRAG_DROP_DIRECTIVES,
      exports: [CdkScrollableModule, ...DRAG_DROP_DIRECTIVES],
      providers: [DragDrop]
    }]
  }], null, null);
})();

// node_modules/date-fns/toDate.mjs
function toDate(argument) {
  const argStr = Object.prototype.toString.call(argument);
  if (argument instanceof Date || typeof argument === "object" && argStr === "[object Date]") {
    return new argument.constructor(+argument);
  } else if (typeof argument === "number" || argStr === "[object Number]" || typeof argument === "string" || argStr === "[object String]") {
    return new Date(argument);
  } else {
    return /* @__PURE__ */ new Date(NaN);
  }
}

// node_modules/date-fns/constructFrom.mjs
function constructFrom(date, value) {
  if (date instanceof Date) {
    return new date.constructor(value);
  } else {
    return new Date(value);
  }
}

// node_modules/date-fns/addDays.mjs
function addDays(date, amount) {
  const _date = toDate(date);
  if (isNaN(amount))
    return constructFrom(date, NaN);
  if (!amount) {
    return _date;
  }
  _date.setDate(_date.getDate() + amount);
  return _date;
}

// node_modules/date-fns/addMonths.mjs
function addMonths(date, amount) {
  const _date = toDate(date);
  if (isNaN(amount))
    return constructFrom(date, NaN);
  if (!amount) {
    return _date;
  }
  const dayOfMonth = _date.getDate();
  const endOfDesiredMonth = constructFrom(date, _date.getTime());
  endOfDesiredMonth.setMonth(_date.getMonth() + amount + 1, 0);
  const daysInMonth = endOfDesiredMonth.getDate();
  if (dayOfMonth >= daysInMonth) {
    return endOfDesiredMonth;
  } else {
    _date.setFullYear(
      endOfDesiredMonth.getFullYear(),
      endOfDesiredMonth.getMonth(),
      dayOfMonth
    );
    return _date;
  }
}

// node_modules/date-fns/isWeekend.mjs
function isWeekend(date) {
  const day = toDate(date).getDay();
  return day === 0 || day === 6;
}

// node_modules/date-fns/addMilliseconds.mjs
function addMilliseconds(date, amount) {
  const timestamp = +toDate(date);
  return constructFrom(date, timestamp + amount);
}

// node_modules/date-fns/constants.mjs
var daysInYear = 365.2425;
var maxTime = Math.pow(10, 8) * 24 * 60 * 60 * 1e3;
var minTime = -maxTime;
var millisecondsInWeek = 6048e5;
var millisecondsInDay = 864e5;
var millisecondsInMinute = 6e4;
var millisecondsInHour = 36e5;
var millisecondsInSecond = 1e3;
var secondsInHour = 3600;
var secondsInDay = secondsInHour * 24;
var secondsInWeek = secondsInDay * 7;
var secondsInYear = secondsInDay * daysInYear;
var secondsInMonth = secondsInYear / 12;
var secondsInQuarter = secondsInMonth * 3;

// node_modules/date-fns/addHours.mjs
function addHours(date, amount) {
  return addMilliseconds(date, amount * millisecondsInHour);
}

// node_modules/date-fns/_lib/defaultOptions.mjs
var defaultOptions = {};
function getDefaultOptions() {
  return defaultOptions;
}
function setDefaultOptions(newOptions) {
  defaultOptions = newOptions;
}

// node_modules/date-fns/startOfWeek.mjs
function startOfWeek(date, options) {
  const defaultOptions2 = getDefaultOptions();
  const weekStartsOn = options?.weekStartsOn ?? options?.locale?.options?.weekStartsOn ?? defaultOptions2.weekStartsOn ?? defaultOptions2.locale?.options?.weekStartsOn ?? 0;
  const _date = toDate(date);
  const day = _date.getDay();
  const diff = (day < weekStartsOn ? 7 : 0) + day - weekStartsOn;
  _date.setDate(_date.getDate() - diff);
  _date.setHours(0, 0, 0, 0);
  return _date;
}

// node_modules/date-fns/startOfISOWeek.mjs
function startOfISOWeek(date) {
  return startOfWeek(date, { weekStartsOn: 1 });
}

// node_modules/date-fns/getISOWeekYear.mjs
function getISOWeekYear(date) {
  const _date = toDate(date);
  const year = _date.getFullYear();
  const fourthOfJanuaryOfNextYear = constructFrom(date, 0);
  fourthOfJanuaryOfNextYear.setFullYear(year + 1, 0, 4);
  fourthOfJanuaryOfNextYear.setHours(0, 0, 0, 0);
  const startOfNextYear = startOfISOWeek(fourthOfJanuaryOfNextYear);
  const fourthOfJanuaryOfThisYear = constructFrom(date, 0);
  fourthOfJanuaryOfThisYear.setFullYear(year, 0, 4);
  fourthOfJanuaryOfThisYear.setHours(0, 0, 0, 0);
  const startOfThisYear = startOfISOWeek(fourthOfJanuaryOfThisYear);
  if (_date.getTime() >= startOfNextYear.getTime()) {
    return year + 1;
  } else if (_date.getTime() >= startOfThisYear.getTime()) {
    return year;
  } else {
    return year - 1;
  }
}

// node_modules/date-fns/startOfDay.mjs
function startOfDay(date) {
  const _date = toDate(date);
  _date.setHours(0, 0, 0, 0);
  return _date;
}

// node_modules/date-fns/_lib/getTimezoneOffsetInMilliseconds.mjs
function getTimezoneOffsetInMilliseconds(date) {
  const _date = toDate(date);
  const utcDate = new Date(
    Date.UTC(
      _date.getFullYear(),
      _date.getMonth(),
      _date.getDate(),
      _date.getHours(),
      _date.getMinutes(),
      _date.getSeconds(),
      _date.getMilliseconds()
    )
  );
  utcDate.setUTCFullYear(_date.getFullYear());
  return +date - +utcDate;
}

// node_modules/date-fns/differenceInCalendarDays.mjs
function differenceInCalendarDays(dateLeft, dateRight) {
  const startOfDayLeft = startOfDay(dateLeft);
  const startOfDayRight = startOfDay(dateRight);
  const timestampLeft = +startOfDayLeft - getTimezoneOffsetInMilliseconds(startOfDayLeft);
  const timestampRight = +startOfDayRight - getTimezoneOffsetInMilliseconds(startOfDayRight);
  return Math.round((timestampLeft - timestampRight) / millisecondsInDay);
}

// node_modules/date-fns/startOfISOWeekYear.mjs
function startOfISOWeekYear(date) {
  const year = getISOWeekYear(date);
  const fourthOfJanuary = constructFrom(date, 0);
  fourthOfJanuary.setFullYear(year, 0, 4);
  fourthOfJanuary.setHours(0, 0, 0, 0);
  return startOfISOWeek(fourthOfJanuary);
}

// node_modules/date-fns/addMinutes.mjs
function addMinutes(date, amount) {
  return addMilliseconds(date, amount * millisecondsInMinute);
}

// node_modules/date-fns/addQuarters.mjs
function addQuarters(date, amount) {
  const months = amount * 3;
  return addMonths(date, months);
}

// node_modules/date-fns/addSeconds.mjs
function addSeconds(date, amount) {
  return addMilliseconds(date, amount * 1e3);
}

// node_modules/date-fns/addWeeks.mjs
function addWeeks(date, amount) {
  const days = amount * 7;
  return addDays(date, days);
}

// node_modules/date-fns/addYears.mjs
function addYears(date, amount) {
  return addMonths(date, amount * 12);
}

// node_modules/date-fns/constructNow.mjs
function constructNow(date) {
  return constructFrom(date, Date.now());
}

// node_modules/date-fns/isSameDay.mjs
function isSameDay(dateLeft, dateRight) {
  const dateLeftStartOfDay = startOfDay(dateLeft);
  const dateRightStartOfDay = startOfDay(dateRight);
  return +dateLeftStartOfDay === +dateRightStartOfDay;
}

// node_modules/date-fns/isDate.mjs
function isDate(value) {
  return value instanceof Date || typeof value === "object" && Object.prototype.toString.call(value) === "[object Date]";
}

// node_modules/date-fns/isValid.mjs
function isValid(date) {
  if (!isDate(date) && typeof date !== "number") {
    return false;
  }
  const _date = toDate(date);
  return !isNaN(Number(_date));
}

// node_modules/date-fns/getQuarter.mjs
function getQuarter(date) {
  const _date = toDate(date);
  const quarter = Math.trunc(_date.getMonth() / 3) + 1;
  return quarter;
}

// node_modules/date-fns/differenceInCalendarQuarters.mjs
function differenceInCalendarQuarters(dateLeft, dateRight) {
  const _dateLeft = toDate(dateLeft);
  const _dateRight = toDate(dateRight);
  const yearDiff = _dateLeft.getFullYear() - _dateRight.getFullYear();
  const quarterDiff = getQuarter(_dateLeft) - getQuarter(_dateRight);
  return yearDiff * 4 + quarterDiff;
}

// node_modules/date-fns/differenceInCalendarYears.mjs
function differenceInCalendarYears(dateLeft, dateRight) {
  const _dateLeft = toDate(dateLeft);
  const _dateRight = toDate(dateRight);
  return _dateLeft.getFullYear() - _dateRight.getFullYear();
}

// node_modules/date-fns/differenceInDays.mjs
function differenceInDays(dateLeft, dateRight) {
  const _dateLeft = toDate(dateLeft);
  const _dateRight = toDate(dateRight);
  const sign = compareLocalAsc(_dateLeft, _dateRight);
  const difference = Math.abs(differenceInCalendarDays(_dateLeft, _dateRight));
  _dateLeft.setDate(_dateLeft.getDate() - sign * difference);
  const isLastDayNotFull = Number(
    compareLocalAsc(_dateLeft, _dateRight) === -sign
  );
  const result = sign * (difference - isLastDayNotFull);
  return result === 0 ? 0 : result;
}
function compareLocalAsc(dateLeft, dateRight) {
  const diff = dateLeft.getFullYear() - dateRight.getFullYear() || dateLeft.getMonth() - dateRight.getMonth() || dateLeft.getDate() - dateRight.getDate() || dateLeft.getHours() - dateRight.getHours() || dateLeft.getMinutes() - dateRight.getMinutes() || dateLeft.getSeconds() - dateRight.getSeconds() || dateLeft.getMilliseconds() - dateRight.getMilliseconds();
  if (diff < 0) {
    return -1;
  } else if (diff > 0) {
    return 1;
  } else {
    return diff;
  }
}

// node_modules/date-fns/_lib/getRoundingMethod.mjs
function getRoundingMethod(method) {
  return (number) => {
    const round = method ? Math[method] : Math.trunc;
    const result = round(number);
    return result === 0 ? 0 : result;
  };
}

// node_modules/date-fns/differenceInMilliseconds.mjs
function differenceInMilliseconds(dateLeft, dateRight) {
  return +toDate(dateLeft) - +toDate(dateRight);
}

// node_modules/date-fns/differenceInHours.mjs
function differenceInHours(dateLeft, dateRight, options) {
  const diff = differenceInMilliseconds(dateLeft, dateRight) / millisecondsInHour;
  return getRoundingMethod(options?.roundingMethod)(diff);
}

// node_modules/date-fns/differenceInMinutes.mjs
function differenceInMinutes(dateLeft, dateRight, options) {
  const diff = differenceInMilliseconds(dateLeft, dateRight) / millisecondsInMinute;
  return getRoundingMethod(options?.roundingMethod)(diff);
}

// node_modules/date-fns/endOfDay.mjs
function endOfDay(date) {
  const _date = toDate(date);
  _date.setHours(23, 59, 59, 999);
  return _date;
}

// node_modules/date-fns/endOfMonth.mjs
function endOfMonth(date) {
  const _date = toDate(date);
  const month = _date.getMonth();
  _date.setFullYear(_date.getFullYear(), month + 1, 0);
  _date.setHours(23, 59, 59, 999);
  return _date;
}

// node_modules/date-fns/eachDayOfInterval.mjs
function eachDayOfInterval(interval2, options) {
  const startDate = toDate(interval2.start);
  const endDate = toDate(interval2.end);
  let reversed = +startDate > +endDate;
  const endTime = reversed ? +startDate : +endDate;
  const currentDate = reversed ? endDate : startDate;
  currentDate.setHours(0, 0, 0, 0);
  let step = options?.step ?? 1;
  if (!step)
    return [];
  if (step < 0) {
    step = -step;
    reversed = !reversed;
  }
  const dates = [];
  while (+currentDate <= endTime) {
    dates.push(toDate(currentDate));
    currentDate.setDate(currentDate.getDate() + step);
    currentDate.setHours(0, 0, 0, 0);
  }
  return reversed ? dates.reverse() : dates;
}

// node_modules/date-fns/eachHourOfInterval.mjs
function eachHourOfInterval(interval2, options) {
  const startDate = toDate(interval2.start);
  const endDate = toDate(interval2.end);
  let reversed = +startDate > +endDate;
  const endTime = reversed ? +startDate : +endDate;
  let currentDate = reversed ? endDate : startDate;
  currentDate.setMinutes(0, 0, 0);
  let step = options?.step ?? 1;
  if (!step)
    return [];
  if (step < 0) {
    step = -step;
    reversed = !reversed;
  }
  const dates = [];
  while (+currentDate <= endTime) {
    dates.push(toDate(currentDate));
    currentDate = addHours(currentDate, step);
  }
  return reversed ? dates.reverse() : dates;
}

// node_modules/date-fns/startOfMinute.mjs
function startOfMinute(date) {
  const _date = toDate(date);
  _date.setSeconds(0, 0);
  return _date;
}

// node_modules/date-fns/eachMonthOfInterval.mjs
function eachMonthOfInterval(interval2, options) {
  const startDate = toDate(interval2.start);
  const endDate = toDate(interval2.end);
  let reversed = +startDate > +endDate;
  const endTime = reversed ? +startDate : +endDate;
  const currentDate = reversed ? endDate : startDate;
  currentDate.setHours(0, 0, 0, 0);
  currentDate.setDate(1);
  let step = options?.step ?? 1;
  if (!step)
    return [];
  if (step < 0) {
    step = -step;
    reversed = !reversed;
  }
  const dates = [];
  while (+currentDate <= endTime) {
    dates.push(toDate(currentDate));
    currentDate.setMonth(currentDate.getMonth() + step);
  }
  return reversed ? dates.reverse() : dates;
}

// node_modules/date-fns/startOfQuarter.mjs
function startOfQuarter(date) {
  const _date = toDate(date);
  const currentMonth = _date.getMonth();
  const month = currentMonth - currentMonth % 3;
  _date.setMonth(month, 1);
  _date.setHours(0, 0, 0, 0);
  return _date;
}

// node_modules/date-fns/eachWeekOfInterval.mjs
function eachWeekOfInterval(interval2, options) {
  const startDate = toDate(interval2.start);
  const endDate = toDate(interval2.end);
  let reversed = +startDate > +endDate;
  const startDateWeek = reversed ? startOfWeek(endDate, options) : startOfWeek(startDate, options);
  const endDateWeek = reversed ? startOfWeek(startDate, options) : startOfWeek(endDate, options);
  startDateWeek.setHours(15);
  endDateWeek.setHours(15);
  const endTime = +endDateWeek.getTime();
  let currentDate = startDateWeek;
  let step = options?.step ?? 1;
  if (!step)
    return [];
  if (step < 0) {
    step = -step;
    reversed = !reversed;
  }
  const dates = [];
  while (+currentDate <= endTime) {
    currentDate.setHours(0);
    dates.push(toDate(currentDate));
    currentDate = addWeeks(currentDate, step);
    currentDate.setHours(15);
  }
  return reversed ? dates.reverse() : dates;
}

// node_modules/date-fns/startOfMonth.mjs
function startOfMonth(date) {
  const _date = toDate(date);
  _date.setDate(1);
  _date.setHours(0, 0, 0, 0);
  return _date;
}

// node_modules/date-fns/endOfYear.mjs
function endOfYear(date) {
  const _date = toDate(date);
  const year = _date.getFullYear();
  _date.setFullYear(year + 1, 0, 0);
  _date.setHours(23, 59, 59, 999);
  return _date;
}

// node_modules/date-fns/startOfYear.mjs
function startOfYear(date) {
  const cleanDate = toDate(date);
  const _date = constructFrom(date, 0);
  _date.setFullYear(cleanDate.getFullYear(), 0, 1);
  _date.setHours(0, 0, 0, 0);
  return _date;
}

// node_modules/date-fns/eachYearOfInterval.mjs
function eachYearOfInterval(interval2, options) {
  const startDate = toDate(interval2.start);
  const endDate = toDate(interval2.end);
  let reversed = +startDate > +endDate;
  const endTime = reversed ? +startDate : +endDate;
  const currentDate = reversed ? endDate : startDate;
  currentDate.setHours(0, 0, 0, 0);
  currentDate.setMonth(0, 1);
  let step = options?.step ?? 1;
  if (!step)
    return [];
  if (step < 0) {
    step = -step;
    reversed = !reversed;
  }
  const dates = [];
  while (+currentDate <= endTime) {
    dates.push(toDate(currentDate));
    currentDate.setFullYear(currentDate.getFullYear() + step);
  }
  return reversed ? dates.reverse() : dates;
}

// node_modules/date-fns/endOfHour.mjs
function endOfHour(date) {
  const _date = toDate(date);
  _date.setMinutes(59, 59, 999);
  return _date;
}

// node_modules/date-fns/endOfWeek.mjs
function endOfWeek(date, options) {
  const defaultOptions2 = getDefaultOptions();
  const weekStartsOn = options?.weekStartsOn ?? options?.locale?.options?.weekStartsOn ?? defaultOptions2.weekStartsOn ?? defaultOptions2.locale?.options?.weekStartsOn ?? 0;
  const _date = toDate(date);
  const day = _date.getDay();
  const diff = (day < weekStartsOn ? -7 : 0) + 6 - (day - weekStartsOn);
  _date.setDate(_date.getDate() + diff);
  _date.setHours(23, 59, 59, 999);
  return _date;
}

// node_modules/date-fns/endOfMinute.mjs
function endOfMinute(date) {
  const _date = toDate(date);
  _date.setSeconds(59, 999);
  return _date;
}

// node_modules/date-fns/endOfQuarter.mjs
function endOfQuarter(date) {
  const _date = toDate(date);
  const currentMonth = _date.getMonth();
  const month = currentMonth - currentMonth % 3 + 3;
  _date.setMonth(month, 0);
  _date.setHours(23, 59, 59, 999);
  return _date;
}

// node_modules/date-fns/locale/en-US/_lib/formatDistance.mjs
var formatDistanceLocale = {
  lessThanXSeconds: {
    one: "less than a second",
    other: "less than {{count}} seconds"
  },
  xSeconds: {
    one: "1 second",
    other: "{{count}} seconds"
  },
  halfAMinute: "half a minute",
  lessThanXMinutes: {
    one: "less than a minute",
    other: "less than {{count}} minutes"
  },
  xMinutes: {
    one: "1 minute",
    other: "{{count}} minutes"
  },
  aboutXHours: {
    one: "about 1 hour",
    other: "about {{count}} hours"
  },
  xHours: {
    one: "1 hour",
    other: "{{count}} hours"
  },
  xDays: {
    one: "1 day",
    other: "{{count}} days"
  },
  aboutXWeeks: {
    one: "about 1 week",
    other: "about {{count}} weeks"
  },
  xWeeks: {
    one: "1 week",
    other: "{{count}} weeks"
  },
  aboutXMonths: {
    one: "about 1 month",
    other: "about {{count}} months"
  },
  xMonths: {
    one: "1 month",
    other: "{{count}} months"
  },
  aboutXYears: {
    one: "about 1 year",
    other: "about {{count}} years"
  },
  xYears: {
    one: "1 year",
    other: "{{count}} years"
  },
  overXYears: {
    one: "over 1 year",
    other: "over {{count}} years"
  },
  almostXYears: {
    one: "almost 1 year",
    other: "almost {{count}} years"
  }
};
var formatDistance = (token, count, options) => {
  let result;
  const tokenValue = formatDistanceLocale[token];
  if (typeof tokenValue === "string") {
    result = tokenValue;
  } else if (count === 1) {
    result = tokenValue.one;
  } else {
    result = tokenValue.other.replace("{{count}}", count.toString());
  }
  if (options?.addSuffix) {
    if (options.comparison && options.comparison > 0) {
      return "in " + result;
    } else {
      return result + " ago";
    }
  }
  return result;
};

// node_modules/date-fns/locale/_lib/buildFormatLongFn.mjs
function buildFormatLongFn(args) {
  return (options = {}) => {
    const width = options.width ? String(options.width) : args.defaultWidth;
    const format2 = args.formats[width] || args.formats[args.defaultWidth];
    return format2;
  };
}

// node_modules/date-fns/locale/en-US/_lib/formatLong.mjs
var dateFormats = {
  full: "EEEE, MMMM do, y",
  long: "MMMM do, y",
  medium: "MMM d, y",
  short: "MM/dd/yyyy"
};
var timeFormats = {
  full: "h:mm:ss a zzzz",
  long: "h:mm:ss a z",
  medium: "h:mm:ss a",
  short: "h:mm a"
};
var dateTimeFormats = {
  full: "{{date}} 'at' {{time}}",
  long: "{{date}} 'at' {{time}}",
  medium: "{{date}}, {{time}}",
  short: "{{date}}, {{time}}"
};
var formatLong = {
  date: buildFormatLongFn({
    formats: dateFormats,
    defaultWidth: "full"
  }),
  time: buildFormatLongFn({
    formats: timeFormats,
    defaultWidth: "full"
  }),
  dateTime: buildFormatLongFn({
    formats: dateTimeFormats,
    defaultWidth: "full"
  })
};

// node_modules/date-fns/locale/en-US/_lib/formatRelative.mjs
var formatRelativeLocale = {
  lastWeek: "'last' eeee 'at' p",
  yesterday: "'yesterday at' p",
  today: "'today at' p",
  tomorrow: "'tomorrow at' p",
  nextWeek: "eeee 'at' p",
  other: "P"
};
var formatRelative = (token, _date, _baseDate, _options) => formatRelativeLocale[token];

// node_modules/date-fns/locale/_lib/buildLocalizeFn.mjs
function buildLocalizeFn(args) {
  return (value, options) => {
    const context = options?.context ? String(options.context) : "standalone";
    let valuesArray;
    if (context === "formatting" && args.formattingValues) {
      const defaultWidth = args.defaultFormattingWidth || args.defaultWidth;
      const width = options?.width ? String(options.width) : defaultWidth;
      valuesArray = args.formattingValues[width] || args.formattingValues[defaultWidth];
    } else {
      const defaultWidth = args.defaultWidth;
      const width = options?.width ? String(options.width) : args.defaultWidth;
      valuesArray = args.values[width] || args.values[defaultWidth];
    }
    const index = args.argumentCallback ? args.argumentCallback(value) : value;
    return valuesArray[index];
  };
}

// node_modules/date-fns/locale/en-US/_lib/localize.mjs
var eraValues = {
  narrow: ["B", "A"],
  abbreviated: ["BC", "AD"],
  wide: ["Before Christ", "Anno Domini"]
};
var quarterValues = {
  narrow: ["1", "2", "3", "4"],
  abbreviated: ["Q1", "Q2", "Q3", "Q4"],
  wide: ["1st quarter", "2nd quarter", "3rd quarter", "4th quarter"]
};
var monthValues = {
  narrow: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
  abbreviated: [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec"
  ],
  wide: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
  ]
};
var dayValues = {
  narrow: ["S", "M", "T", "W", "T", "F", "S"],
  short: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
  abbreviated: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  wide: [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
  ]
};
var dayPeriodValues = {
  narrow: {
    am: "a",
    pm: "p",
    midnight: "mi",
    noon: "n",
    morning: "morning",
    afternoon: "afternoon",
    evening: "evening",
    night: "night"
  },
  abbreviated: {
    am: "AM",
    pm: "PM",
    midnight: "midnight",
    noon: "noon",
    morning: "morning",
    afternoon: "afternoon",
    evening: "evening",
    night: "night"
  },
  wide: {
    am: "a.m.",
    pm: "p.m.",
    midnight: "midnight",
    noon: "noon",
    morning: "morning",
    afternoon: "afternoon",
    evening: "evening",
    night: "night"
  }
};
var formattingDayPeriodValues = {
  narrow: {
    am: "a",
    pm: "p",
    midnight: "mi",
    noon: "n",
    morning: "in the morning",
    afternoon: "in the afternoon",
    evening: "in the evening",
    night: "at night"
  },
  abbreviated: {
    am: "AM",
    pm: "PM",
    midnight: "midnight",
    noon: "noon",
    morning: "in the morning",
    afternoon: "in the afternoon",
    evening: "in the evening",
    night: "at night"
  },
  wide: {
    am: "a.m.",
    pm: "p.m.",
    midnight: "midnight",
    noon: "noon",
    morning: "in the morning",
    afternoon: "in the afternoon",
    evening: "in the evening",
    night: "at night"
  }
};
var ordinalNumber = (dirtyNumber, _options) => {
  const number = Number(dirtyNumber);
  const rem100 = number % 100;
  if (rem100 > 20 || rem100 < 10) {
    switch (rem100 % 10) {
      case 1:
        return number + "st";
      case 2:
        return number + "nd";
      case 3:
        return number + "rd";
    }
  }
  return number + "th";
};
var localize = {
  ordinalNumber,
  era: buildLocalizeFn({
    values: eraValues,
    defaultWidth: "wide"
  }),
  quarter: buildLocalizeFn({
    values: quarterValues,
    defaultWidth: "wide",
    argumentCallback: (quarter) => quarter - 1
  }),
  month: buildLocalizeFn({
    values: monthValues,
    defaultWidth: "wide"
  }),
  day: buildLocalizeFn({
    values: dayValues,
    defaultWidth: "wide"
  }),
  dayPeriod: buildLocalizeFn({
    values: dayPeriodValues,
    defaultWidth: "wide",
    formattingValues: formattingDayPeriodValues,
    defaultFormattingWidth: "wide"
  })
};

// node_modules/date-fns/locale/_lib/buildMatchFn.mjs
function buildMatchFn(args) {
  return (string, options = {}) => {
    const width = options.width;
    const matchPattern = width && args.matchPatterns[width] || args.matchPatterns[args.defaultMatchWidth];
    const matchResult = string.match(matchPattern);
    if (!matchResult) {
      return null;
    }
    const matchedString = matchResult[0];
    const parsePatterns = width && args.parsePatterns[width] || args.parsePatterns[args.defaultParseWidth];
    const key = Array.isArray(parsePatterns) ? findIndex(parsePatterns, (pattern) => pattern.test(matchedString)) : (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any -- I challange you to fix the type
      findKey(parsePatterns, (pattern) => pattern.test(matchedString))
    );
    let value;
    value = args.valueCallback ? args.valueCallback(key) : key;
    value = options.valueCallback ? (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any -- I challange you to fix the type
      options.valueCallback(value)
    ) : value;
    const rest = string.slice(matchedString.length);
    return { value, rest };
  };
}
function findKey(object, predicate) {
  for (const key in object) {
    if (Object.prototype.hasOwnProperty.call(object, key) && predicate(object[key])) {
      return key;
    }
  }
  return void 0;
}
function findIndex(array, predicate) {
  for (let key = 0; key < array.length; key++) {
    if (predicate(array[key])) {
      return key;
    }
  }
  return void 0;
}

// node_modules/date-fns/locale/_lib/buildMatchPatternFn.mjs
function buildMatchPatternFn(args) {
  return (string, options = {}) => {
    const matchResult = string.match(args.matchPattern);
    if (!matchResult)
      return null;
    const matchedString = matchResult[0];
    const parseResult = string.match(args.parsePattern);
    if (!parseResult)
      return null;
    let value = args.valueCallback ? args.valueCallback(parseResult[0]) : parseResult[0];
    value = options.valueCallback ? options.valueCallback(value) : value;
    const rest = string.slice(matchedString.length);
    return { value, rest };
  };
}

// node_modules/date-fns/locale/en-US/_lib/match.mjs
var matchOrdinalNumberPattern = /^(\d+)(th|st|nd|rd)?/i;
var parseOrdinalNumberPattern = /\d+/i;
var matchEraPatterns = {
  narrow: /^(b|a)/i,
  abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
  wide: /^(before christ|before common era|anno domini|common era)/i
};
var parseEraPatterns = {
  any: [/^b/i, /^(a|c)/i]
};
var matchQuarterPatterns = {
  narrow: /^[1234]/i,
  abbreviated: /^q[1234]/i,
  wide: /^[1234](th|st|nd|rd)? quarter/i
};
var parseQuarterPatterns = {
  any: [/1/i, /2/i, /3/i, /4/i]
};
var matchMonthPatterns = {
  narrow: /^[jfmasond]/i,
  abbreviated: /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,
  wide: /^(january|february|march|april|may|june|july|august|september|october|november|december)/i
};
var parseMonthPatterns = {
  narrow: [
    /^j/i,
    /^f/i,
    /^m/i,
    /^a/i,
    /^m/i,
    /^j/i,
    /^j/i,
    /^a/i,
    /^s/i,
    /^o/i,
    /^n/i,
    /^d/i
  ],
  any: [
    /^ja/i,
    /^f/i,
    /^mar/i,
    /^ap/i,
    /^may/i,
    /^jun/i,
    /^jul/i,
    /^au/i,
    /^s/i,
    /^o/i,
    /^n/i,
    /^d/i
  ]
};
var matchDayPatterns = {
  narrow: /^[smtwf]/i,
  short: /^(su|mo|tu|we|th|fr|sa)/i,
  abbreviated: /^(sun|mon|tue|wed|thu|fri|sat)/i,
  wide: /^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i
};
var parseDayPatterns = {
  narrow: [/^s/i, /^m/i, /^t/i, /^w/i, /^t/i, /^f/i, /^s/i],
  any: [/^su/i, /^m/i, /^tu/i, /^w/i, /^th/i, /^f/i, /^sa/i]
};
var matchDayPeriodPatterns = {
  narrow: /^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,
  any: /^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i
};
var parseDayPeriodPatterns = {
  any: {
    am: /^a/i,
    pm: /^p/i,
    midnight: /^mi/i,
    noon: /^no/i,
    morning: /morning/i,
    afternoon: /afternoon/i,
    evening: /evening/i,
    night: /night/i
  }
};
var match = {
  ordinalNumber: buildMatchPatternFn({
    matchPattern: matchOrdinalNumberPattern,
    parsePattern: parseOrdinalNumberPattern,
    valueCallback: (value) => parseInt(value, 10)
  }),
  era: buildMatchFn({
    matchPatterns: matchEraPatterns,
    defaultMatchWidth: "wide",
    parsePatterns: parseEraPatterns,
    defaultParseWidth: "any"
  }),
  quarter: buildMatchFn({
    matchPatterns: matchQuarterPatterns,
    defaultMatchWidth: "wide",
    parsePatterns: parseQuarterPatterns,
    defaultParseWidth: "any",
    valueCallback: (index) => index + 1
  }),
  month: buildMatchFn({
    matchPatterns: matchMonthPatterns,
    defaultMatchWidth: "wide",
    parsePatterns: parseMonthPatterns,
    defaultParseWidth: "any"
  }),
  day: buildMatchFn({
    matchPatterns: matchDayPatterns,
    defaultMatchWidth: "wide",
    parsePatterns: parseDayPatterns,
    defaultParseWidth: "any"
  }),
  dayPeriod: buildMatchFn({
    matchPatterns: matchDayPeriodPatterns,
    defaultMatchWidth: "any",
    parsePatterns: parseDayPeriodPatterns,
    defaultParseWidth: "any"
  })
};

// node_modules/date-fns/locale/en-US.mjs
var enUS = {
  code: "en-US",
  formatDistance,
  formatLong,
  formatRelative,
  localize,
  match,
  options: {
    weekStartsOn: 0,
    firstWeekContainsDate: 1
  }
};

// node_modules/date-fns/getDayOfYear.mjs
function getDayOfYear(date) {
  const _date = toDate(date);
  const diff = differenceInCalendarDays(_date, startOfYear(_date));
  const dayOfYear = diff + 1;
  return dayOfYear;
}

// node_modules/date-fns/getISOWeek.mjs
function getISOWeek(date) {
  const _date = toDate(date);
  const diff = +startOfISOWeek(_date) - +startOfISOWeekYear(_date);
  return Math.round(diff / millisecondsInWeek) + 1;
}

// node_modules/date-fns/getWeekYear.mjs
function getWeekYear(date, options) {
  const _date = toDate(date);
  const year = _date.getFullYear();
  const defaultOptions2 = getDefaultOptions();
  const firstWeekContainsDate = options?.firstWeekContainsDate ?? options?.locale?.options?.firstWeekContainsDate ?? defaultOptions2.firstWeekContainsDate ?? defaultOptions2.locale?.options?.firstWeekContainsDate ?? 1;
  const firstWeekOfNextYear = constructFrom(date, 0);
  firstWeekOfNextYear.setFullYear(year + 1, 0, firstWeekContainsDate);
  firstWeekOfNextYear.setHours(0, 0, 0, 0);
  const startOfNextYear = startOfWeek(firstWeekOfNextYear, options);
  const firstWeekOfThisYear = constructFrom(date, 0);
  firstWeekOfThisYear.setFullYear(year, 0, firstWeekContainsDate);
  firstWeekOfThisYear.setHours(0, 0, 0, 0);
  const startOfThisYear = startOfWeek(firstWeekOfThisYear, options);
  if (_date.getTime() >= startOfNextYear.getTime()) {
    return year + 1;
  } else if (_date.getTime() >= startOfThisYear.getTime()) {
    return year;
  } else {
    return year - 1;
  }
}

// node_modules/date-fns/startOfWeekYear.mjs
function startOfWeekYear(date, options) {
  const defaultOptions2 = getDefaultOptions();
  const firstWeekContainsDate = options?.firstWeekContainsDate ?? options?.locale?.options?.firstWeekContainsDate ?? defaultOptions2.firstWeekContainsDate ?? defaultOptions2.locale?.options?.firstWeekContainsDate ?? 1;
  const year = getWeekYear(date, options);
  const firstWeek = constructFrom(date, 0);
  firstWeek.setFullYear(year, 0, firstWeekContainsDate);
  firstWeek.setHours(0, 0, 0, 0);
  const _date = startOfWeek(firstWeek, options);
  return _date;
}

// node_modules/date-fns/getWeek.mjs
function getWeek(date, options) {
  const _date = toDate(date);
  const diff = +startOfWeek(_date, options) - +startOfWeekYear(_date, options);
  return Math.round(diff / millisecondsInWeek) + 1;
}

// node_modules/date-fns/_lib/addLeadingZeros.mjs
function addLeadingZeros(number, targetLength) {
  const sign = number < 0 ? "-" : "";
  const output = Math.abs(number).toString().padStart(targetLength, "0");
  return sign + output;
}

// node_modules/date-fns/_lib/format/lightFormatters.mjs
var lightFormatters = {
  // Year
  y(date, token) {
    const signedYear = date.getFullYear();
    const year = signedYear > 0 ? signedYear : 1 - signedYear;
    return addLeadingZeros(token === "yy" ? year % 100 : year, token.length);
  },
  // Month
  M(date, token) {
    const month = date.getMonth();
    return token === "M" ? String(month + 1) : addLeadingZeros(month + 1, 2);
  },
  // Day of the month
  d(date, token) {
    return addLeadingZeros(date.getDate(), token.length);
  },
  // AM or PM
  a(date, token) {
    const dayPeriodEnumValue = date.getHours() / 12 >= 1 ? "pm" : "am";
    switch (token) {
      case "a":
      case "aa":
        return dayPeriodEnumValue.toUpperCase();
      case "aaa":
        return dayPeriodEnumValue;
      case "aaaaa":
        return dayPeriodEnumValue[0];
      case "aaaa":
      default:
        return dayPeriodEnumValue === "am" ? "a.m." : "p.m.";
    }
  },
  // Hour [1-12]
  h(date, token) {
    return addLeadingZeros(date.getHours() % 12 || 12, token.length);
  },
  // Hour [0-23]
  H(date, token) {
    return addLeadingZeros(date.getHours(), token.length);
  },
  // Minute
  m(date, token) {
    return addLeadingZeros(date.getMinutes(), token.length);
  },
  // Second
  s(date, token) {
    return addLeadingZeros(date.getSeconds(), token.length);
  },
  // Fraction of second
  S(date, token) {
    const numberOfDigits = token.length;
    const milliseconds = date.getMilliseconds();
    const fractionalSeconds = Math.trunc(
      milliseconds * Math.pow(10, numberOfDigits - 3)
    );
    return addLeadingZeros(fractionalSeconds, token.length);
  }
};

// node_modules/date-fns/_lib/format/formatters.mjs
var dayPeriodEnum = {
  am: "am",
  pm: "pm",
  midnight: "midnight",
  noon: "noon",
  morning: "morning",
  afternoon: "afternoon",
  evening: "evening",
  night: "night"
};
var formatters = {
  // Era
  G: function(date, token, localize2) {
    const era = date.getFullYear() > 0 ? 1 : 0;
    switch (token) {
      case "G":
      case "GG":
      case "GGG":
        return localize2.era(era, { width: "abbreviated" });
      case "GGGGG":
        return localize2.era(era, { width: "narrow" });
      case "GGGG":
      default:
        return localize2.era(era, { width: "wide" });
    }
  },
  // Year
  y: function(date, token, localize2) {
    if (token === "yo") {
      const signedYear = date.getFullYear();
      const year = signedYear > 0 ? signedYear : 1 - signedYear;
      return localize2.ordinalNumber(year, { unit: "year" });
    }
    return lightFormatters.y(date, token);
  },
  // Local week-numbering year
  Y: function(date, token, localize2, options) {
    const signedWeekYear = getWeekYear(date, options);
    const weekYear = signedWeekYear > 0 ? signedWeekYear : 1 - signedWeekYear;
    if (token === "YY") {
      const twoDigitYear = weekYear % 100;
      return addLeadingZeros(twoDigitYear, 2);
    }
    if (token === "Yo") {
      return localize2.ordinalNumber(weekYear, { unit: "year" });
    }
    return addLeadingZeros(weekYear, token.length);
  },
  // ISO week-numbering year
  R: function(date, token) {
    const isoWeekYear = getISOWeekYear(date);
    return addLeadingZeros(isoWeekYear, token.length);
  },
  // Extended year. This is a single number designating the year of this calendar system.
  // The main difference between `y` and `u` localizers are B.C. years:
  // | Year | `y` | `u` |
  // |------|-----|-----|
  // | AC 1 |   1 |   1 |
  // | BC 1 |   1 |   0 |
  // | BC 2 |   2 |  -1 |
  // Also `yy` always returns the last two digits of a year,
  // while `uu` pads single digit years to 2 characters and returns other years unchanged.
  u: function(date, token) {
    const year = date.getFullYear();
    return addLeadingZeros(year, token.length);
  },
  // Quarter
  Q: function(date, token, localize2) {
    const quarter = Math.ceil((date.getMonth() + 1) / 3);
    switch (token) {
      case "Q":
        return String(quarter);
      case "QQ":
        return addLeadingZeros(quarter, 2);
      case "Qo":
        return localize2.ordinalNumber(quarter, { unit: "quarter" });
      case "QQQ":
        return localize2.quarter(quarter, {
          width: "abbreviated",
          context: "formatting"
        });
      case "QQQQQ":
        return localize2.quarter(quarter, {
          width: "narrow",
          context: "formatting"
        });
      case "QQQQ":
      default:
        return localize2.quarter(quarter, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // Stand-alone quarter
  q: function(date, token, localize2) {
    const quarter = Math.ceil((date.getMonth() + 1) / 3);
    switch (token) {
      case "q":
        return String(quarter);
      case "qq":
        return addLeadingZeros(quarter, 2);
      case "qo":
        return localize2.ordinalNumber(quarter, { unit: "quarter" });
      case "qqq":
        return localize2.quarter(quarter, {
          width: "abbreviated",
          context: "standalone"
        });
      case "qqqqq":
        return localize2.quarter(quarter, {
          width: "narrow",
          context: "standalone"
        });
      case "qqqq":
      default:
        return localize2.quarter(quarter, {
          width: "wide",
          context: "standalone"
        });
    }
  },
  // Month
  M: function(date, token, localize2) {
    const month = date.getMonth();
    switch (token) {
      case "M":
      case "MM":
        return lightFormatters.M(date, token);
      case "Mo":
        return localize2.ordinalNumber(month + 1, { unit: "month" });
      case "MMM":
        return localize2.month(month, {
          width: "abbreviated",
          context: "formatting"
        });
      case "MMMMM":
        return localize2.month(month, {
          width: "narrow",
          context: "formatting"
        });
      case "MMMM":
      default:
        return localize2.month(month, { width: "wide", context: "formatting" });
    }
  },
  // Stand-alone month
  L: function(date, token, localize2) {
    const month = date.getMonth();
    switch (token) {
      case "L":
        return String(month + 1);
      case "LL":
        return addLeadingZeros(month + 1, 2);
      case "Lo":
        return localize2.ordinalNumber(month + 1, { unit: "month" });
      case "LLL":
        return localize2.month(month, {
          width: "abbreviated",
          context: "standalone"
        });
      case "LLLLL":
        return localize2.month(month, {
          width: "narrow",
          context: "standalone"
        });
      case "LLLL":
      default:
        return localize2.month(month, { width: "wide", context: "standalone" });
    }
  },
  // Local week of year
  w: function(date, token, localize2, options) {
    const week = getWeek(date, options);
    if (token === "wo") {
      return localize2.ordinalNumber(week, { unit: "week" });
    }
    return addLeadingZeros(week, token.length);
  },
  // ISO week of year
  I: function(date, token, localize2) {
    const isoWeek = getISOWeek(date);
    if (token === "Io") {
      return localize2.ordinalNumber(isoWeek, { unit: "week" });
    }
    return addLeadingZeros(isoWeek, token.length);
  },
  // Day of the month
  d: function(date, token, localize2) {
    if (token === "do") {
      return localize2.ordinalNumber(date.getDate(), { unit: "date" });
    }
    return lightFormatters.d(date, token);
  },
  // Day of year
  D: function(date, token, localize2) {
    const dayOfYear = getDayOfYear(date);
    if (token === "Do") {
      return localize2.ordinalNumber(dayOfYear, { unit: "dayOfYear" });
    }
    return addLeadingZeros(dayOfYear, token.length);
  },
  // Day of week
  E: function(date, token, localize2) {
    const dayOfWeek = date.getDay();
    switch (token) {
      case "E":
      case "EE":
      case "EEE":
        return localize2.day(dayOfWeek, {
          width: "abbreviated",
          context: "formatting"
        });
      case "EEEEE":
        return localize2.day(dayOfWeek, {
          width: "narrow",
          context: "formatting"
        });
      case "EEEEEE":
        return localize2.day(dayOfWeek, {
          width: "short",
          context: "formatting"
        });
      case "EEEE":
      default:
        return localize2.day(dayOfWeek, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // Local day of week
  e: function(date, token, localize2, options) {
    const dayOfWeek = date.getDay();
    const localDayOfWeek = (dayOfWeek - options.weekStartsOn + 8) % 7 || 7;
    switch (token) {
      case "e":
        return String(localDayOfWeek);
      case "ee":
        return addLeadingZeros(localDayOfWeek, 2);
      case "eo":
        return localize2.ordinalNumber(localDayOfWeek, { unit: "day" });
      case "eee":
        return localize2.day(dayOfWeek, {
          width: "abbreviated",
          context: "formatting"
        });
      case "eeeee":
        return localize2.day(dayOfWeek, {
          width: "narrow",
          context: "formatting"
        });
      case "eeeeee":
        return localize2.day(dayOfWeek, {
          width: "short",
          context: "formatting"
        });
      case "eeee":
      default:
        return localize2.day(dayOfWeek, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // Stand-alone local day of week
  c: function(date, token, localize2, options) {
    const dayOfWeek = date.getDay();
    const localDayOfWeek = (dayOfWeek - options.weekStartsOn + 8) % 7 || 7;
    switch (token) {
      case "c":
        return String(localDayOfWeek);
      case "cc":
        return addLeadingZeros(localDayOfWeek, token.length);
      case "co":
        return localize2.ordinalNumber(localDayOfWeek, { unit: "day" });
      case "ccc":
        return localize2.day(dayOfWeek, {
          width: "abbreviated",
          context: "standalone"
        });
      case "ccccc":
        return localize2.day(dayOfWeek, {
          width: "narrow",
          context: "standalone"
        });
      case "cccccc":
        return localize2.day(dayOfWeek, {
          width: "short",
          context: "standalone"
        });
      case "cccc":
      default:
        return localize2.day(dayOfWeek, {
          width: "wide",
          context: "standalone"
        });
    }
  },
  // ISO day of week
  i: function(date, token, localize2) {
    const dayOfWeek = date.getDay();
    const isoDayOfWeek = dayOfWeek === 0 ? 7 : dayOfWeek;
    switch (token) {
      case "i":
        return String(isoDayOfWeek);
      case "ii":
        return addLeadingZeros(isoDayOfWeek, token.length);
      case "io":
        return localize2.ordinalNumber(isoDayOfWeek, { unit: "day" });
      case "iii":
        return localize2.day(dayOfWeek, {
          width: "abbreviated",
          context: "formatting"
        });
      case "iiiii":
        return localize2.day(dayOfWeek, {
          width: "narrow",
          context: "formatting"
        });
      case "iiiiii":
        return localize2.day(dayOfWeek, {
          width: "short",
          context: "formatting"
        });
      case "iiii":
      default:
        return localize2.day(dayOfWeek, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // AM or PM
  a: function(date, token, localize2) {
    const hours = date.getHours();
    const dayPeriodEnumValue = hours / 12 >= 1 ? "pm" : "am";
    switch (token) {
      case "a":
      case "aa":
        return localize2.dayPeriod(dayPeriodEnumValue, {
          width: "abbreviated",
          context: "formatting"
        });
      case "aaa":
        return localize2.dayPeriod(dayPeriodEnumValue, {
          width: "abbreviated",
          context: "formatting"
        }).toLowerCase();
      case "aaaaa":
        return localize2.dayPeriod(dayPeriodEnumValue, {
          width: "narrow",
          context: "formatting"
        });
      case "aaaa":
      default:
        return localize2.dayPeriod(dayPeriodEnumValue, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // AM, PM, midnight, noon
  b: function(date, token, localize2) {
    const hours = date.getHours();
    let dayPeriodEnumValue;
    if (hours === 12) {
      dayPeriodEnumValue = dayPeriodEnum.noon;
    } else if (hours === 0) {
      dayPeriodEnumValue = dayPeriodEnum.midnight;
    } else {
      dayPeriodEnumValue = hours / 12 >= 1 ? "pm" : "am";
    }
    switch (token) {
      case "b":
      case "bb":
        return localize2.dayPeriod(dayPeriodEnumValue, {
          width: "abbreviated",
          context: "formatting"
        });
      case "bbb":
        return localize2.dayPeriod(dayPeriodEnumValue, {
          width: "abbreviated",
          context: "formatting"
        }).toLowerCase();
      case "bbbbb":
        return localize2.dayPeriod(dayPeriodEnumValue, {
          width: "narrow",
          context: "formatting"
        });
      case "bbbb":
      default:
        return localize2.dayPeriod(dayPeriodEnumValue, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // in the morning, in the afternoon, in the evening, at night
  B: function(date, token, localize2) {
    const hours = date.getHours();
    let dayPeriodEnumValue;
    if (hours >= 17) {
      dayPeriodEnumValue = dayPeriodEnum.evening;
    } else if (hours >= 12) {
      dayPeriodEnumValue = dayPeriodEnum.afternoon;
    } else if (hours >= 4) {
      dayPeriodEnumValue = dayPeriodEnum.morning;
    } else {
      dayPeriodEnumValue = dayPeriodEnum.night;
    }
    switch (token) {
      case "B":
      case "BB":
      case "BBB":
        return localize2.dayPeriod(dayPeriodEnumValue, {
          width: "abbreviated",
          context: "formatting"
        });
      case "BBBBB":
        return localize2.dayPeriod(dayPeriodEnumValue, {
          width: "narrow",
          context: "formatting"
        });
      case "BBBB":
      default:
        return localize2.dayPeriod(dayPeriodEnumValue, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // Hour [1-12]
  h: function(date, token, localize2) {
    if (token === "ho") {
      let hours = date.getHours() % 12;
      if (hours === 0)
        hours = 12;
      return localize2.ordinalNumber(hours, { unit: "hour" });
    }
    return lightFormatters.h(date, token);
  },
  // Hour [0-23]
  H: function(date, token, localize2) {
    if (token === "Ho") {
      return localize2.ordinalNumber(date.getHours(), { unit: "hour" });
    }
    return lightFormatters.H(date, token);
  },
  // Hour [0-11]
  K: function(date, token, localize2) {
    const hours = date.getHours() % 12;
    if (token === "Ko") {
      return localize2.ordinalNumber(hours, { unit: "hour" });
    }
    return addLeadingZeros(hours, token.length);
  },
  // Hour [1-24]
  k: function(date, token, localize2) {
    let hours = date.getHours();
    if (hours === 0)
      hours = 24;
    if (token === "ko") {
      return localize2.ordinalNumber(hours, { unit: "hour" });
    }
    return addLeadingZeros(hours, token.length);
  },
  // Minute
  m: function(date, token, localize2) {
    if (token === "mo") {
      return localize2.ordinalNumber(date.getMinutes(), { unit: "minute" });
    }
    return lightFormatters.m(date, token);
  },
  // Second
  s: function(date, token, localize2) {
    if (token === "so") {
      return localize2.ordinalNumber(date.getSeconds(), { unit: "second" });
    }
    return lightFormatters.s(date, token);
  },
  // Fraction of second
  S: function(date, token) {
    return lightFormatters.S(date, token);
  },
  // Timezone (ISO-8601. If offset is 0, output is always `'Z'`)
  X: function(date, token, _localize) {
    const timezoneOffset = date.getTimezoneOffset();
    if (timezoneOffset === 0) {
      return "Z";
    }
    switch (token) {
      case "X":
        return formatTimezoneWithOptionalMinutes(timezoneOffset);
      case "XXXX":
      case "XX":
        return formatTimezone(timezoneOffset);
      case "XXXXX":
      case "XXX":
      default:
        return formatTimezone(timezoneOffset, ":");
    }
  },
  // Timezone (ISO-8601. If offset is 0, output is `'+00:00'` or equivalent)
  x: function(date, token, _localize) {
    const timezoneOffset = date.getTimezoneOffset();
    switch (token) {
      case "x":
        return formatTimezoneWithOptionalMinutes(timezoneOffset);
      case "xxxx":
      case "xx":
        return formatTimezone(timezoneOffset);
      case "xxxxx":
      case "xxx":
      default:
        return formatTimezone(timezoneOffset, ":");
    }
  },
  // Timezone (GMT)
  O: function(date, token, _localize) {
    const timezoneOffset = date.getTimezoneOffset();
    switch (token) {
      case "O":
      case "OO":
      case "OOO":
        return "GMT" + formatTimezoneShort(timezoneOffset, ":");
      case "OOOO":
      default:
        return "GMT" + formatTimezone(timezoneOffset, ":");
    }
  },
  // Timezone (specific non-location)
  z: function(date, token, _localize) {
    const timezoneOffset = date.getTimezoneOffset();
    switch (token) {
      case "z":
      case "zz":
      case "zzz":
        return "GMT" + formatTimezoneShort(timezoneOffset, ":");
      case "zzzz":
      default:
        return "GMT" + formatTimezone(timezoneOffset, ":");
    }
  },
  // Seconds timestamp
  t: function(date, token, _localize) {
    const timestamp = Math.trunc(date.getTime() / 1e3);
    return addLeadingZeros(timestamp, token.length);
  },
  // Milliseconds timestamp
  T: function(date, token, _localize) {
    const timestamp = date.getTime();
    return addLeadingZeros(timestamp, token.length);
  }
};
function formatTimezoneShort(offset, delimiter = "") {
  const sign = offset > 0 ? "-" : "+";
  const absOffset = Math.abs(offset);
  const hours = Math.trunc(absOffset / 60);
  const minutes = absOffset % 60;
  if (minutes === 0) {
    return sign + String(hours);
  }
  return sign + String(hours) + delimiter + addLeadingZeros(minutes, 2);
}
function formatTimezoneWithOptionalMinutes(offset, delimiter) {
  if (offset % 60 === 0) {
    const sign = offset > 0 ? "-" : "+";
    return sign + addLeadingZeros(Math.abs(offset) / 60, 2);
  }
  return formatTimezone(offset, delimiter);
}
function formatTimezone(offset, delimiter = "") {
  const sign = offset > 0 ? "-" : "+";
  const absOffset = Math.abs(offset);
  const hours = addLeadingZeros(Math.trunc(absOffset / 60), 2);
  const minutes = addLeadingZeros(absOffset % 60, 2);
  return sign + hours + delimiter + minutes;
}

// node_modules/date-fns/_lib/format/longFormatters.mjs
var dateLongFormatter = (pattern, formatLong2) => {
  switch (pattern) {
    case "P":
      return formatLong2.date({ width: "short" });
    case "PP":
      return formatLong2.date({ width: "medium" });
    case "PPP":
      return formatLong2.date({ width: "long" });
    case "PPPP":
    default:
      return formatLong2.date({ width: "full" });
  }
};
var timeLongFormatter = (pattern, formatLong2) => {
  switch (pattern) {
    case "p":
      return formatLong2.time({ width: "short" });
    case "pp":
      return formatLong2.time({ width: "medium" });
    case "ppp":
      return formatLong2.time({ width: "long" });
    case "pppp":
    default:
      return formatLong2.time({ width: "full" });
  }
};
var dateTimeLongFormatter = (pattern, formatLong2) => {
  const matchResult = pattern.match(/(P+)(p+)?/) || [];
  const datePattern = matchResult[1];
  const timePattern = matchResult[2];
  if (!timePattern) {
    return dateLongFormatter(pattern, formatLong2);
  }
  let dateTimeFormat;
  switch (datePattern) {
    case "P":
      dateTimeFormat = formatLong2.dateTime({ width: "short" });
      break;
    case "PP":
      dateTimeFormat = formatLong2.dateTime({ width: "medium" });
      break;
    case "PPP":
      dateTimeFormat = formatLong2.dateTime({ width: "long" });
      break;
    case "PPPP":
    default:
      dateTimeFormat = formatLong2.dateTime({ width: "full" });
      break;
  }
  return dateTimeFormat.replace("{{date}}", dateLongFormatter(datePattern, formatLong2)).replace("{{time}}", timeLongFormatter(timePattern, formatLong2));
};
var longFormatters = {
  p: timeLongFormatter,
  P: dateTimeLongFormatter
};

// node_modules/date-fns/_lib/protectedTokens.mjs
var dayOfYearTokenRE = /^D+$/;
var weekYearTokenRE = /^Y+$/;
var throwTokens = ["D", "DD", "YY", "YYYY"];
function isProtectedDayOfYearToken(token) {
  return dayOfYearTokenRE.test(token);
}
function isProtectedWeekYearToken(token) {
  return weekYearTokenRE.test(token);
}
function warnOrThrowProtectedError(token, format2, input) {
  const _message = message(token, format2, input);
  console.warn(_message);
  if (throwTokens.includes(token))
    throw new RangeError(_message);
}
function message(token, format2, input) {
  const subject = token[0] === "Y" ? "years" : "days of the month";
  return `Use \`${token.toLowerCase()}\` instead of \`${token}\` (in \`${format2}\`) for formatting ${subject} to the input \`${input}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`;
}

// node_modules/date-fns/format.mjs
var formattingTokensRegExp = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g;
var longFormattingTokensRegExp = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g;
var escapedStringRegExp = /^'([^]*?)'?$/;
var doubleQuoteRegExp = /''/g;
var unescapedLatinCharacterRegExp = /[a-zA-Z]/;
function format(date, formatStr, options) {
  const defaultOptions2 = getDefaultOptions();
  const locale = options?.locale ?? defaultOptions2.locale ?? enUS;
  const firstWeekContainsDate = options?.firstWeekContainsDate ?? options?.locale?.options?.firstWeekContainsDate ?? defaultOptions2.firstWeekContainsDate ?? defaultOptions2.locale?.options?.firstWeekContainsDate ?? 1;
  const weekStartsOn = options?.weekStartsOn ?? options?.locale?.options?.weekStartsOn ?? defaultOptions2.weekStartsOn ?? defaultOptions2.locale?.options?.weekStartsOn ?? 0;
  const originalDate = toDate(date);
  if (!isValid(originalDate)) {
    throw new RangeError("Invalid time value");
  }
  let parts = formatStr.match(longFormattingTokensRegExp).map((substring) => {
    const firstCharacter = substring[0];
    if (firstCharacter === "p" || firstCharacter === "P") {
      const longFormatter = longFormatters[firstCharacter];
      return longFormatter(substring, locale.formatLong);
    }
    return substring;
  }).join("").match(formattingTokensRegExp).map((substring) => {
    if (substring === "''") {
      return { isToken: false, value: "'" };
    }
    const firstCharacter = substring[0];
    if (firstCharacter === "'") {
      return { isToken: false, value: cleanEscapedString(substring) };
    }
    if (formatters[firstCharacter]) {
      return { isToken: true, value: substring };
    }
    if (firstCharacter.match(unescapedLatinCharacterRegExp)) {
      throw new RangeError(
        "Format string contains an unescaped latin alphabet character `" + firstCharacter + "`"
      );
    }
    return { isToken: false, value: substring };
  });
  if (locale.localize.preprocessor) {
    parts = locale.localize.preprocessor(originalDate, parts);
  }
  const formatterOptions = {
    firstWeekContainsDate,
    weekStartsOn,
    locale
  };
  return parts.map((part) => {
    if (!part.isToken)
      return part.value;
    const token = part.value;
    if (!options?.useAdditionalWeekYearTokens && isProtectedWeekYearToken(token) || !options?.useAdditionalDayOfYearTokens && isProtectedDayOfYearToken(token)) {
      warnOrThrowProtectedError(token, formatStr, String(date));
    }
    const formatter = formatters[token[0]];
    return formatter(originalDate, token, locale.localize, formatterOptions);
  }).join("");
}
function cleanEscapedString(input) {
  const matched = input.match(escapedStringRegExp);
  if (!matched) {
    return input;
  }
  return matched[1].replace(doubleQuoteRegExp, "'");
}

// node_modules/date-fns/fromUnixTime.mjs
function fromUnixTime(unixTime) {
  return toDate(unixTime * 1e3);
}

// node_modules/date-fns/getDaysInMonth.mjs
function getDaysInMonth(date) {
  const _date = toDate(date);
  const year = _date.getFullYear();
  const monthIndex = _date.getMonth();
  const lastDayOfMonth2 = constructFrom(date, 0);
  lastDayOfMonth2.setFullYear(year, monthIndex + 1, 0);
  lastDayOfMonth2.setHours(0, 0, 0, 0);
  return lastDayOfMonth2.getDate();
}

// node_modules/date-fns/getISODay.mjs
function getISODay(date) {
  const _date = toDate(date);
  let day = _date.getDay();
  if (day === 0) {
    day = 7;
  }
  return day;
}

// node_modules/date-fns/getUnixTime.mjs
function getUnixTime(date) {
  return Math.trunc(+toDate(date) / 1e3);
}

// node_modules/date-fns/parse/_lib/Setter.mjs
var Setter = class {
  subPriority = 0;
  validate(_utcDate, _options) {
    return true;
  }
};
var ValueSetter = class extends Setter {
  constructor(value, validateValue, setValue, priority, subPriority) {
    super();
    this.value = value;
    this.validateValue = validateValue;
    this.setValue = setValue;
    this.priority = priority;
    if (subPriority) {
      this.subPriority = subPriority;
    }
  }
  validate(date, options) {
    return this.validateValue(date, this.value, options);
  }
  set(date, flags, options) {
    return this.setValue(date, flags, this.value, options);
  }
};

// node_modules/date-fns/parse/_lib/Parser.mjs
var Parser = class {
  run(dateString, token, match2, options) {
    const result = this.parse(dateString, token, match2, options);
    if (!result) {
      return null;
    }
    return {
      setter: new ValueSetter(
        result.value,
        this.validate,
        this.set,
        this.priority,
        this.subPriority
      ),
      rest: result.rest
    };
  }
  validate(_utcDate, _value, _options) {
    return true;
  }
};

// node_modules/date-fns/parse/_lib/parsers/EraParser.mjs
var EraParser = class extends Parser {
  priority = 140;
  parse(dateString, token, match2) {
    switch (token) {
      case "G":
      case "GG":
      case "GGG":
        return match2.era(dateString, { width: "abbreviated" }) || match2.era(dateString, { width: "narrow" });
      case "GGGGG":
        return match2.era(dateString, { width: "narrow" });
      case "GGGG":
      default:
        return match2.era(dateString, { width: "wide" }) || match2.era(dateString, { width: "abbreviated" }) || match2.era(dateString, { width: "narrow" });
    }
  }
  set(date, flags, value) {
    flags.era = value;
    date.setFullYear(value, 0, 1);
    date.setHours(0, 0, 0, 0);
    return date;
  }
  incompatibleTokens = ["R", "u", "t", "T"];
};

// node_modules/date-fns/parse/_lib/constants.mjs
var numericPatterns = {
  month: /^(1[0-2]|0?\d)/,
  // 0 to 12
  date: /^(3[0-1]|[0-2]?\d)/,
  // 0 to 31
  dayOfYear: /^(36[0-6]|3[0-5]\d|[0-2]?\d?\d)/,
  // 0 to 366
  week: /^(5[0-3]|[0-4]?\d)/,
  // 0 to 53
  hour23h: /^(2[0-3]|[0-1]?\d)/,
  // 0 to 23
  hour24h: /^(2[0-4]|[0-1]?\d)/,
  // 0 to 24
  hour11h: /^(1[0-1]|0?\d)/,
  // 0 to 11
  hour12h: /^(1[0-2]|0?\d)/,
  // 0 to 12
  minute: /^[0-5]?\d/,
  // 0 to 59
  second: /^[0-5]?\d/,
  // 0 to 59
  singleDigit: /^\d/,
  // 0 to 9
  twoDigits: /^\d{1,2}/,
  // 0 to 99
  threeDigits: /^\d{1,3}/,
  // 0 to 999
  fourDigits: /^\d{1,4}/,
  // 0 to 9999
  anyDigitsSigned: /^-?\d+/,
  singleDigitSigned: /^-?\d/,
  // 0 to 9, -0 to -9
  twoDigitsSigned: /^-?\d{1,2}/,
  // 0 to 99, -0 to -99
  threeDigitsSigned: /^-?\d{1,3}/,
  // 0 to 999, -0 to -999
  fourDigitsSigned: /^-?\d{1,4}/
  // 0 to 9999, -0 to -9999
};
var timezonePatterns = {
  basicOptionalMinutes: /^([+-])(\d{2})(\d{2})?|Z/,
  basic: /^([+-])(\d{2})(\d{2})|Z/,
  basicOptionalSeconds: /^([+-])(\d{2})(\d{2})((\d{2}))?|Z/,
  extended: /^([+-])(\d{2}):(\d{2})|Z/,
  extendedOptionalSeconds: /^([+-])(\d{2}):(\d{2})(:(\d{2}))?|Z/
};

// node_modules/date-fns/parse/_lib/utils.mjs
function mapValue(parseFnResult, mapFn) {
  if (!parseFnResult) {
    return parseFnResult;
  }
  return {
    value: mapFn(parseFnResult.value),
    rest: parseFnResult.rest
  };
}
function parseNumericPattern(pattern, dateString) {
  const matchResult = dateString.match(pattern);
  if (!matchResult) {
    return null;
  }
  return {
    value: parseInt(matchResult[0], 10),
    rest: dateString.slice(matchResult[0].length)
  };
}
function parseTimezonePattern(pattern, dateString) {
  const matchResult = dateString.match(pattern);
  if (!matchResult) {
    return null;
  }
  if (matchResult[0] === "Z") {
    return {
      value: 0,
      rest: dateString.slice(1)
    };
  }
  const sign = matchResult[1] === "+" ? 1 : -1;
  const hours = matchResult[2] ? parseInt(matchResult[2], 10) : 0;
  const minutes = matchResult[3] ? parseInt(matchResult[3], 10) : 0;
  const seconds = matchResult[5] ? parseInt(matchResult[5], 10) : 0;
  return {
    value: sign * (hours * millisecondsInHour + minutes * millisecondsInMinute + seconds * millisecondsInSecond),
    rest: dateString.slice(matchResult[0].length)
  };
}
function parseAnyDigitsSigned(dateString) {
  return parseNumericPattern(numericPatterns.anyDigitsSigned, dateString);
}
function parseNDigits(n, dateString) {
  switch (n) {
    case 1:
      return parseNumericPattern(numericPatterns.singleDigit, dateString);
    case 2:
      return parseNumericPattern(numericPatterns.twoDigits, dateString);
    case 3:
      return parseNumericPattern(numericPatterns.threeDigits, dateString);
    case 4:
      return parseNumericPattern(numericPatterns.fourDigits, dateString);
    default:
      return parseNumericPattern(new RegExp("^\\d{1," + n + "}"), dateString);
  }
}
function parseNDigitsSigned(n, dateString) {
  switch (n) {
    case 1:
      return parseNumericPattern(numericPatterns.singleDigitSigned, dateString);
    case 2:
      return parseNumericPattern(numericPatterns.twoDigitsSigned, dateString);
    case 3:
      return parseNumericPattern(numericPatterns.threeDigitsSigned, dateString);
    case 4:
      return parseNumericPattern(numericPatterns.fourDigitsSigned, dateString);
    default:
      return parseNumericPattern(new RegExp("^-?\\d{1," + n + "}"), dateString);
  }
}
function dayPeriodEnumToHours(dayPeriod) {
  switch (dayPeriod) {
    case "morning":
      return 4;
    case "evening":
      return 17;
    case "pm":
    case "noon":
    case "afternoon":
      return 12;
    case "am":
    case "midnight":
    case "night":
    default:
      return 0;
  }
}
function normalizeTwoDigitYear(twoDigitYear, currentYear) {
  const isCommonEra = currentYear > 0;
  const absCurrentYear = isCommonEra ? currentYear : 1 - currentYear;
  let result;
  if (absCurrentYear <= 50) {
    result = twoDigitYear || 100;
  } else {
    const rangeEnd = absCurrentYear + 50;
    const rangeEndCentury = Math.trunc(rangeEnd / 100) * 100;
    const isPreviousCentury = twoDigitYear >= rangeEnd % 100;
    result = twoDigitYear + rangeEndCentury - (isPreviousCentury ? 100 : 0);
  }
  return isCommonEra ? result : 1 - result;
}
function isLeapYearIndex(year) {
  return year % 400 === 0 || year % 4 === 0 && year % 100 !== 0;
}

// node_modules/date-fns/parse/_lib/parsers/YearParser.mjs
var YearParser = class extends Parser {
  priority = 130;
  incompatibleTokens = ["Y", "R", "u", "w", "I", "i", "e", "c", "t", "T"];
  parse(dateString, token, match2) {
    const valueCallback = (year) => ({
      year,
      isTwoDigitYear: token === "yy"
    });
    switch (token) {
      case "y":
        return mapValue(parseNDigits(4, dateString), valueCallback);
      case "yo":
        return mapValue(
          match2.ordinalNumber(dateString, {
            unit: "year"
          }),
          valueCallback
        );
      default:
        return mapValue(parseNDigits(token.length, dateString), valueCallback);
    }
  }
  validate(_date, value) {
    return value.isTwoDigitYear || value.year > 0;
  }
  set(date, flags, value) {
    const currentYear = date.getFullYear();
    if (value.isTwoDigitYear) {
      const normalizedTwoDigitYear = normalizeTwoDigitYear(
        value.year,
        currentYear
      );
      date.setFullYear(normalizedTwoDigitYear, 0, 1);
      date.setHours(0, 0, 0, 0);
      return date;
    }
    const year = !("era" in flags) || flags.era === 1 ? value.year : 1 - value.year;
    date.setFullYear(year, 0, 1);
    date.setHours(0, 0, 0, 0);
    return date;
  }
};

// node_modules/date-fns/parse/_lib/parsers/LocalWeekYearParser.mjs
var LocalWeekYearParser = class extends Parser {
  priority = 130;
  parse(dateString, token, match2) {
    const valueCallback = (year) => ({
      year,
      isTwoDigitYear: token === "YY"
    });
    switch (token) {
      case "Y":
        return mapValue(parseNDigits(4, dateString), valueCallback);
      case "Yo":
        return mapValue(
          match2.ordinalNumber(dateString, {
            unit: "year"
          }),
          valueCallback
        );
      default:
        return mapValue(parseNDigits(token.length, dateString), valueCallback);
    }
  }
  validate(_date, value) {
    return value.isTwoDigitYear || value.year > 0;
  }
  set(date, flags, value, options) {
    const currentYear = getWeekYear(date, options);
    if (value.isTwoDigitYear) {
      const normalizedTwoDigitYear = normalizeTwoDigitYear(
        value.year,
        currentYear
      );
      date.setFullYear(
        normalizedTwoDigitYear,
        0,
        options.firstWeekContainsDate
      );
      date.setHours(0, 0, 0, 0);
      return startOfWeek(date, options);
    }
    const year = !("era" in flags) || flags.era === 1 ? value.year : 1 - value.year;
    date.setFullYear(year, 0, options.firstWeekContainsDate);
    date.setHours(0, 0, 0, 0);
    return startOfWeek(date, options);
  }
  incompatibleTokens = [
    "y",
    "R",
    "u",
    "Q",
    "q",
    "M",
    "L",
    "I",
    "d",
    "D",
    "i",
    "t",
    "T"
  ];
};

// node_modules/date-fns/parse/_lib/parsers/ISOWeekYearParser.mjs
var ISOWeekYearParser = class extends Parser {
  priority = 130;
  parse(dateString, token) {
    if (token === "R") {
      return parseNDigitsSigned(4, dateString);
    }
    return parseNDigitsSigned(token.length, dateString);
  }
  set(date, _flags, value) {
    const firstWeekOfYear = constructFrom(date, 0);
    firstWeekOfYear.setFullYear(value, 0, 4);
    firstWeekOfYear.setHours(0, 0, 0, 0);
    return startOfISOWeek(firstWeekOfYear);
  }
  incompatibleTokens = [
    "G",
    "y",
    "Y",
    "u",
    "Q",
    "q",
    "M",
    "L",
    "w",
    "d",
    "D",
    "e",
    "c",
    "t",
    "T"
  ];
};

// node_modules/date-fns/parse/_lib/parsers/ExtendedYearParser.mjs
var ExtendedYearParser = class extends Parser {
  priority = 130;
  parse(dateString, token) {
    if (token === "u") {
      return parseNDigitsSigned(4, dateString);
    }
    return parseNDigitsSigned(token.length, dateString);
  }
  set(date, _flags, value) {
    date.setFullYear(value, 0, 1);
    date.setHours(0, 0, 0, 0);
    return date;
  }
  incompatibleTokens = ["G", "y", "Y", "R", "w", "I", "i", "e", "c", "t", "T"];
};

// node_modules/date-fns/parse/_lib/parsers/QuarterParser.mjs
var QuarterParser = class extends Parser {
  priority = 120;
  parse(dateString, token, match2) {
    switch (token) {
      case "Q":
      case "QQ":
        return parseNDigits(token.length, dateString);
      case "Qo":
        return match2.ordinalNumber(dateString, { unit: "quarter" });
      case "QQQ":
        return match2.quarter(dateString, {
          width: "abbreviated",
          context: "formatting"
        }) || match2.quarter(dateString, {
          width: "narrow",
          context: "formatting"
        });
      case "QQQQQ":
        return match2.quarter(dateString, {
          width: "narrow",
          context: "formatting"
        });
      case "QQQQ":
      default:
        return match2.quarter(dateString, {
          width: "wide",
          context: "formatting"
        }) || match2.quarter(dateString, {
          width: "abbreviated",
          context: "formatting"
        }) || match2.quarter(dateString, {
          width: "narrow",
          context: "formatting"
        });
    }
  }
  validate(_date, value) {
    return value >= 1 && value <= 4;
  }
  set(date, _flags, value) {
    date.setMonth((value - 1) * 3, 1);
    date.setHours(0, 0, 0, 0);
    return date;
  }
  incompatibleTokens = [
    "Y",
    "R",
    "q",
    "M",
    "L",
    "w",
    "I",
    "d",
    "D",
    "i",
    "e",
    "c",
    "t",
    "T"
  ];
};

// node_modules/date-fns/parse/_lib/parsers/StandAloneQuarterParser.mjs
var StandAloneQuarterParser = class extends Parser {
  priority = 120;
  parse(dateString, token, match2) {
    switch (token) {
      case "q":
      case "qq":
        return parseNDigits(token.length, dateString);
      case "qo":
        return match2.ordinalNumber(dateString, { unit: "quarter" });
      case "qqq":
        return match2.quarter(dateString, {
          width: "abbreviated",
          context: "standalone"
        }) || match2.quarter(dateString, {
          width: "narrow",
          context: "standalone"
        });
      case "qqqqq":
        return match2.quarter(dateString, {
          width: "narrow",
          context: "standalone"
        });
      case "qqqq":
      default:
        return match2.quarter(dateString, {
          width: "wide",
          context: "standalone"
        }) || match2.quarter(dateString, {
          width: "abbreviated",
          context: "standalone"
        }) || match2.quarter(dateString, {
          width: "narrow",
          context: "standalone"
        });
    }
  }
  validate(_date, value) {
    return value >= 1 && value <= 4;
  }
  set(date, _flags, value) {
    date.setMonth((value - 1) * 3, 1);
    date.setHours(0, 0, 0, 0);
    return date;
  }
  incompatibleTokens = [
    "Y",
    "R",
    "Q",
    "M",
    "L",
    "w",
    "I",
    "d",
    "D",
    "i",
    "e",
    "c",
    "t",
    "T"
  ];
};

// node_modules/date-fns/parse/_lib/parsers/MonthParser.mjs
var MonthParser = class extends Parser {
  incompatibleTokens = [
    "Y",
    "R",
    "q",
    "Q",
    "L",
    "w",
    "I",
    "D",
    "i",
    "e",
    "c",
    "t",
    "T"
  ];
  priority = 110;
  parse(dateString, token, match2) {
    const valueCallback = (value) => value - 1;
    switch (token) {
      case "M":
        return mapValue(
          parseNumericPattern(numericPatterns.month, dateString),
          valueCallback
        );
      case "MM":
        return mapValue(parseNDigits(2, dateString), valueCallback);
      case "Mo":
        return mapValue(
          match2.ordinalNumber(dateString, {
            unit: "month"
          }),
          valueCallback
        );
      case "MMM":
        return match2.month(dateString, {
          width: "abbreviated",
          context: "formatting"
        }) || match2.month(dateString, { width: "narrow", context: "formatting" });
      case "MMMMM":
        return match2.month(dateString, {
          width: "narrow",
          context: "formatting"
        });
      case "MMMM":
      default:
        return match2.month(dateString, { width: "wide", context: "formatting" }) || match2.month(dateString, {
          width: "abbreviated",
          context: "formatting"
        }) || match2.month(dateString, { width: "narrow", context: "formatting" });
    }
  }
  validate(_date, value) {
    return value >= 0 && value <= 11;
  }
  set(date, _flags, value) {
    date.setMonth(value, 1);
    date.setHours(0, 0, 0, 0);
    return date;
  }
};

// node_modules/date-fns/parse/_lib/parsers/StandAloneMonthParser.mjs
var StandAloneMonthParser = class extends Parser {
  priority = 110;
  parse(dateString, token, match2) {
    const valueCallback = (value) => value - 1;
    switch (token) {
      case "L":
        return mapValue(
          parseNumericPattern(numericPatterns.month, dateString),
          valueCallback
        );
      case "LL":
        return mapValue(parseNDigits(2, dateString), valueCallback);
      case "Lo":
        return mapValue(
          match2.ordinalNumber(dateString, {
            unit: "month"
          }),
          valueCallback
        );
      case "LLL":
        return match2.month(dateString, {
          width: "abbreviated",
          context: "standalone"
        }) || match2.month(dateString, { width: "narrow", context: "standalone" });
      case "LLLLL":
        return match2.month(dateString, {
          width: "narrow",
          context: "standalone"
        });
      case "LLLL":
      default:
        return match2.month(dateString, { width: "wide", context: "standalone" }) || match2.month(dateString, {
          width: "abbreviated",
          context: "standalone"
        }) || match2.month(dateString, { width: "narrow", context: "standalone" });
    }
  }
  validate(_date, value) {
    return value >= 0 && value <= 11;
  }
  set(date, _flags, value) {
    date.setMonth(value, 1);
    date.setHours(0, 0, 0, 0);
    return date;
  }
  incompatibleTokens = [
    "Y",
    "R",
    "q",
    "Q",
    "M",
    "w",
    "I",
    "D",
    "i",
    "e",
    "c",
    "t",
    "T"
  ];
};

// node_modules/date-fns/setWeek.mjs
function setWeek(date, week, options) {
  const _date = toDate(date);
  const diff = getWeek(_date, options) - week;
  _date.setDate(_date.getDate() - diff * 7);
  return _date;
}

// node_modules/date-fns/parse/_lib/parsers/LocalWeekParser.mjs
var LocalWeekParser = class extends Parser {
  priority = 100;
  parse(dateString, token, match2) {
    switch (token) {
      case "w":
        return parseNumericPattern(numericPatterns.week, dateString);
      case "wo":
        return match2.ordinalNumber(dateString, { unit: "week" });
      default:
        return parseNDigits(token.length, dateString);
    }
  }
  validate(_date, value) {
    return value >= 1 && value <= 53;
  }
  set(date, _flags, value, options) {
    return startOfWeek(setWeek(date, value, options), options);
  }
  incompatibleTokens = [
    "y",
    "R",
    "u",
    "q",
    "Q",
    "M",
    "L",
    "I",
    "d",
    "D",
    "i",
    "t",
    "T"
  ];
};

// node_modules/date-fns/setISOWeek.mjs
function setISOWeek(date, week) {
  const _date = toDate(date);
  const diff = getISOWeek(_date) - week;
  _date.setDate(_date.getDate() - diff * 7);
  return _date;
}

// node_modules/date-fns/parse/_lib/parsers/ISOWeekParser.mjs
var ISOWeekParser = class extends Parser {
  priority = 100;
  parse(dateString, token, match2) {
    switch (token) {
      case "I":
        return parseNumericPattern(numericPatterns.week, dateString);
      case "Io":
        return match2.ordinalNumber(dateString, { unit: "week" });
      default:
        return parseNDigits(token.length, dateString);
    }
  }
  validate(_date, value) {
    return value >= 1 && value <= 53;
  }
  set(date, _flags, value) {
    return startOfISOWeek(setISOWeek(date, value));
  }
  incompatibleTokens = [
    "y",
    "Y",
    "u",
    "q",
    "Q",
    "M",
    "L",
    "w",
    "d",
    "D",
    "e",
    "c",
    "t",
    "T"
  ];
};

// node_modules/date-fns/parse/_lib/parsers/DateParser.mjs
var DAYS_IN_MONTH = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
var DAYS_IN_MONTH_LEAP_YEAR = [
  31,
  29,
  31,
  30,
  31,
  30,
  31,
  31,
  30,
  31,
  30,
  31
];
var DateParser = class extends Parser {
  priority = 90;
  subPriority = 1;
  parse(dateString, token, match2) {
    switch (token) {
      case "d":
        return parseNumericPattern(numericPatterns.date, dateString);
      case "do":
        return match2.ordinalNumber(dateString, { unit: "date" });
      default:
        return parseNDigits(token.length, dateString);
    }
  }
  validate(date, value) {
    const year = date.getFullYear();
    const isLeapYear2 = isLeapYearIndex(year);
    const month = date.getMonth();
    if (isLeapYear2) {
      return value >= 1 && value <= DAYS_IN_MONTH_LEAP_YEAR[month];
    } else {
      return value >= 1 && value <= DAYS_IN_MONTH[month];
    }
  }
  set(date, _flags, value) {
    date.setDate(value);
    date.setHours(0, 0, 0, 0);
    return date;
  }
  incompatibleTokens = [
    "Y",
    "R",
    "q",
    "Q",
    "w",
    "I",
    "D",
    "i",
    "e",
    "c",
    "t",
    "T"
  ];
};

// node_modules/date-fns/parse/_lib/parsers/DayOfYearParser.mjs
var DayOfYearParser = class extends Parser {
  priority = 90;
  subpriority = 1;
  parse(dateString, token, match2) {
    switch (token) {
      case "D":
      case "DD":
        return parseNumericPattern(numericPatterns.dayOfYear, dateString);
      case "Do":
        return match2.ordinalNumber(dateString, { unit: "date" });
      default:
        return parseNDigits(token.length, dateString);
    }
  }
  validate(date, value) {
    const year = date.getFullYear();
    const isLeapYear2 = isLeapYearIndex(year);
    if (isLeapYear2) {
      return value >= 1 && value <= 366;
    } else {
      return value >= 1 && value <= 365;
    }
  }
  set(date, _flags, value) {
    date.setMonth(0, value);
    date.setHours(0, 0, 0, 0);
    return date;
  }
  incompatibleTokens = [
    "Y",
    "R",
    "q",
    "Q",
    "M",
    "L",
    "w",
    "I",
    "d",
    "E",
    "i",
    "e",
    "c",
    "t",
    "T"
  ];
};

// node_modules/date-fns/setDay.mjs
function setDay(date, day, options) {
  const defaultOptions2 = getDefaultOptions();
  const weekStartsOn = options?.weekStartsOn ?? options?.locale?.options?.weekStartsOn ?? defaultOptions2.weekStartsOn ?? defaultOptions2.locale?.options?.weekStartsOn ?? 0;
  const _date = toDate(date);
  const currentDay = _date.getDay();
  const remainder = day % 7;
  const dayIndex = (remainder + 7) % 7;
  const delta = 7 - weekStartsOn;
  const diff = day < 0 || day > 6 ? day - (currentDay + delta) % 7 : (dayIndex + delta) % 7 - (currentDay + delta) % 7;
  return addDays(_date, diff);
}

// node_modules/date-fns/parse/_lib/parsers/DayParser.mjs
var DayParser = class extends Parser {
  priority = 90;
  parse(dateString, token, match2) {
    switch (token) {
      case "E":
      case "EE":
      case "EEE":
        return match2.day(dateString, {
          width: "abbreviated",
          context: "formatting"
        }) || match2.day(dateString, { width: "short", context: "formatting" }) || match2.day(dateString, { width: "narrow", context: "formatting" });
      case "EEEEE":
        return match2.day(dateString, {
          width: "narrow",
          context: "formatting"
        });
      case "EEEEEE":
        return match2.day(dateString, { width: "short", context: "formatting" }) || match2.day(dateString, { width: "narrow", context: "formatting" });
      case "EEEE":
      default:
        return match2.day(dateString, { width: "wide", context: "formatting" }) || match2.day(dateString, {
          width: "abbreviated",
          context: "formatting"
        }) || match2.day(dateString, { width: "short", context: "formatting" }) || match2.day(dateString, { width: "narrow", context: "formatting" });
    }
  }
  validate(_date, value) {
    return value >= 0 && value <= 6;
  }
  set(date, _flags, value, options) {
    date = setDay(date, value, options);
    date.setHours(0, 0, 0, 0);
    return date;
  }
  incompatibleTokens = ["D", "i", "e", "c", "t", "T"];
};

// node_modules/date-fns/parse/_lib/parsers/LocalDayParser.mjs
var LocalDayParser = class extends Parser {
  priority = 90;
  parse(dateString, token, match2, options) {
    const valueCallback = (value) => {
      const wholeWeekDays = Math.floor((value - 1) / 7) * 7;
      return (value + options.weekStartsOn + 6) % 7 + wholeWeekDays;
    };
    switch (token) {
      case "e":
      case "ee":
        return mapValue(parseNDigits(token.length, dateString), valueCallback);
      case "eo":
        return mapValue(
          match2.ordinalNumber(dateString, {
            unit: "day"
          }),
          valueCallback
        );
      case "eee":
        return match2.day(dateString, {
          width: "abbreviated",
          context: "formatting"
        }) || match2.day(dateString, { width: "short", context: "formatting" }) || match2.day(dateString, { width: "narrow", context: "formatting" });
      case "eeeee":
        return match2.day(dateString, {
          width: "narrow",
          context: "formatting"
        });
      case "eeeeee":
        return match2.day(dateString, { width: "short", context: "formatting" }) || match2.day(dateString, { width: "narrow", context: "formatting" });
      case "eeee":
      default:
        return match2.day(dateString, { width: "wide", context: "formatting" }) || match2.day(dateString, {
          width: "abbreviated",
          context: "formatting"
        }) || match2.day(dateString, { width: "short", context: "formatting" }) || match2.day(dateString, { width: "narrow", context: "formatting" });
    }
  }
  validate(_date, value) {
    return value >= 0 && value <= 6;
  }
  set(date, _flags, value, options) {
    date = setDay(date, value, options);
    date.setHours(0, 0, 0, 0);
    return date;
  }
  incompatibleTokens = [
    "y",
    "R",
    "u",
    "q",
    "Q",
    "M",
    "L",
    "I",
    "d",
    "D",
    "E",
    "i",
    "c",
    "t",
    "T"
  ];
};

// node_modules/date-fns/parse/_lib/parsers/StandAloneLocalDayParser.mjs
var StandAloneLocalDayParser = class extends Parser {
  priority = 90;
  parse(dateString, token, match2, options) {
    const valueCallback = (value) => {
      const wholeWeekDays = Math.floor((value - 1) / 7) * 7;
      return (value + options.weekStartsOn + 6) % 7 + wholeWeekDays;
    };
    switch (token) {
      case "c":
      case "cc":
        return mapValue(parseNDigits(token.length, dateString), valueCallback);
      case "co":
        return mapValue(
          match2.ordinalNumber(dateString, {
            unit: "day"
          }),
          valueCallback
        );
      case "ccc":
        return match2.day(dateString, {
          width: "abbreviated",
          context: "standalone"
        }) || match2.day(dateString, { width: "short", context: "standalone" }) || match2.day(dateString, { width: "narrow", context: "standalone" });
      case "ccccc":
        return match2.day(dateString, {
          width: "narrow",
          context: "standalone"
        });
      case "cccccc":
        return match2.day(dateString, { width: "short", context: "standalone" }) || match2.day(dateString, { width: "narrow", context: "standalone" });
      case "cccc":
      default:
        return match2.day(dateString, { width: "wide", context: "standalone" }) || match2.day(dateString, {
          width: "abbreviated",
          context: "standalone"
        }) || match2.day(dateString, { width: "short", context: "standalone" }) || match2.day(dateString, { width: "narrow", context: "standalone" });
    }
  }
  validate(_date, value) {
    return value >= 0 && value <= 6;
  }
  set(date, _flags, value, options) {
    date = setDay(date, value, options);
    date.setHours(0, 0, 0, 0);
    return date;
  }
  incompatibleTokens = [
    "y",
    "R",
    "u",
    "q",
    "Q",
    "M",
    "L",
    "I",
    "d",
    "D",
    "E",
    "i",
    "e",
    "t",
    "T"
  ];
};

// node_modules/date-fns/setISODay.mjs
function setISODay(date, day) {
  const _date = toDate(date);
  const currentDay = getISODay(_date);
  const diff = day - currentDay;
  return addDays(_date, diff);
}

// node_modules/date-fns/parse/_lib/parsers/ISODayParser.mjs
var ISODayParser = class extends Parser {
  priority = 90;
  parse(dateString, token, match2) {
    const valueCallback = (value) => {
      if (value === 0) {
        return 7;
      }
      return value;
    };
    switch (token) {
      case "i":
      case "ii":
        return parseNDigits(token.length, dateString);
      case "io":
        return match2.ordinalNumber(dateString, { unit: "day" });
      case "iii":
        return mapValue(
          match2.day(dateString, {
            width: "abbreviated",
            context: "formatting"
          }) || match2.day(dateString, {
            width: "short",
            context: "formatting"
          }) || match2.day(dateString, {
            width: "narrow",
            context: "formatting"
          }),
          valueCallback
        );
      case "iiiii":
        return mapValue(
          match2.day(dateString, {
            width: "narrow",
            context: "formatting"
          }),
          valueCallback
        );
      case "iiiiii":
        return mapValue(
          match2.day(dateString, {
            width: "short",
            context: "formatting"
          }) || match2.day(dateString, {
            width: "narrow",
            context: "formatting"
          }),
          valueCallback
        );
      case "iiii":
      default:
        return mapValue(
          match2.day(dateString, {
            width: "wide",
            context: "formatting"
          }) || match2.day(dateString, {
            width: "abbreviated",
            context: "formatting"
          }) || match2.day(dateString, {
            width: "short",
            context: "formatting"
          }) || match2.day(dateString, {
            width: "narrow",
            context: "formatting"
          }),
          valueCallback
        );
    }
  }
  validate(_date, value) {
    return value >= 1 && value <= 7;
  }
  set(date, _flags, value) {
    date = setISODay(date, value);
    date.setHours(0, 0, 0, 0);
    return date;
  }
  incompatibleTokens = [
    "y",
    "Y",
    "u",
    "q",
    "Q",
    "M",
    "L",
    "w",
    "d",
    "D",
    "E",
    "e",
    "c",
    "t",
    "T"
  ];
};

// node_modules/date-fns/parse/_lib/parsers/AMPMParser.mjs
var AMPMParser = class extends Parser {
  priority = 80;
  parse(dateString, token, match2) {
    switch (token) {
      case "a":
      case "aa":
      case "aaa":
        return match2.dayPeriod(dateString, {
          width: "abbreviated",
          context: "formatting"
        }) || match2.dayPeriod(dateString, {
          width: "narrow",
          context: "formatting"
        });
      case "aaaaa":
        return match2.dayPeriod(dateString, {
          width: "narrow",
          context: "formatting"
        });
      case "aaaa":
      default:
        return match2.dayPeriod(dateString, {
          width: "wide",
          context: "formatting"
        }) || match2.dayPeriod(dateString, {
          width: "abbreviated",
          context: "formatting"
        }) || match2.dayPeriod(dateString, {
          width: "narrow",
          context: "formatting"
        });
    }
  }
  set(date, _flags, value) {
    date.setHours(dayPeriodEnumToHours(value), 0, 0, 0);
    return date;
  }
  incompatibleTokens = ["b", "B", "H", "k", "t", "T"];
};

// node_modules/date-fns/parse/_lib/parsers/AMPMMidnightParser.mjs
var AMPMMidnightParser = class extends Parser {
  priority = 80;
  parse(dateString, token, match2) {
    switch (token) {
      case "b":
      case "bb":
      case "bbb":
        return match2.dayPeriod(dateString, {
          width: "abbreviated",
          context: "formatting"
        }) || match2.dayPeriod(dateString, {
          width: "narrow",
          context: "formatting"
        });
      case "bbbbb":
        return match2.dayPeriod(dateString, {
          width: "narrow",
          context: "formatting"
        });
      case "bbbb":
      default:
        return match2.dayPeriod(dateString, {
          width: "wide",
          context: "formatting"
        }) || match2.dayPeriod(dateString, {
          width: "abbreviated",
          context: "formatting"
        }) || match2.dayPeriod(dateString, {
          width: "narrow",
          context: "formatting"
        });
    }
  }
  set(date, _flags, value) {
    date.setHours(dayPeriodEnumToHours(value), 0, 0, 0);
    return date;
  }
  incompatibleTokens = ["a", "B", "H", "k", "t", "T"];
};

// node_modules/date-fns/parse/_lib/parsers/DayPeriodParser.mjs
var DayPeriodParser = class extends Parser {
  priority = 80;
  parse(dateString, token, match2) {
    switch (token) {
      case "B":
      case "BB":
      case "BBB":
        return match2.dayPeriod(dateString, {
          width: "abbreviated",
          context: "formatting"
        }) || match2.dayPeriod(dateString, {
          width: "narrow",
          context: "formatting"
        });
      case "BBBBB":
        return match2.dayPeriod(dateString, {
          width: "narrow",
          context: "formatting"
        });
      case "BBBB":
      default:
        return match2.dayPeriod(dateString, {
          width: "wide",
          context: "formatting"
        }) || match2.dayPeriod(dateString, {
          width: "abbreviated",
          context: "formatting"
        }) || match2.dayPeriod(dateString, {
          width: "narrow",
          context: "formatting"
        });
    }
  }
  set(date, _flags, value) {
    date.setHours(dayPeriodEnumToHours(value), 0, 0, 0);
    return date;
  }
  incompatibleTokens = ["a", "b", "t", "T"];
};

// node_modules/date-fns/parse/_lib/parsers/Hour1to12Parser.mjs
var Hour1to12Parser = class extends Parser {
  priority = 70;
  parse(dateString, token, match2) {
    switch (token) {
      case "h":
        return parseNumericPattern(numericPatterns.hour12h, dateString);
      case "ho":
        return match2.ordinalNumber(dateString, { unit: "hour" });
      default:
        return parseNDigits(token.length, dateString);
    }
  }
  validate(_date, value) {
    return value >= 1 && value <= 12;
  }
  set(date, _flags, value) {
    const isPM = date.getHours() >= 12;
    if (isPM && value < 12) {
      date.setHours(value + 12, 0, 0, 0);
    } else if (!isPM && value === 12) {
      date.setHours(0, 0, 0, 0);
    } else {
      date.setHours(value, 0, 0, 0);
    }
    return date;
  }
  incompatibleTokens = ["H", "K", "k", "t", "T"];
};

// node_modules/date-fns/parse/_lib/parsers/Hour0to23Parser.mjs
var Hour0to23Parser = class extends Parser {
  priority = 70;
  parse(dateString, token, match2) {
    switch (token) {
      case "H":
        return parseNumericPattern(numericPatterns.hour23h, dateString);
      case "Ho":
        return match2.ordinalNumber(dateString, { unit: "hour" });
      default:
        return parseNDigits(token.length, dateString);
    }
  }
  validate(_date, value) {
    return value >= 0 && value <= 23;
  }
  set(date, _flags, value) {
    date.setHours(value, 0, 0, 0);
    return date;
  }
  incompatibleTokens = ["a", "b", "h", "K", "k", "t", "T"];
};

// node_modules/date-fns/parse/_lib/parsers/Hour0To11Parser.mjs
var Hour0To11Parser = class extends Parser {
  priority = 70;
  parse(dateString, token, match2) {
    switch (token) {
      case "K":
        return parseNumericPattern(numericPatterns.hour11h, dateString);
      case "Ko":
        return match2.ordinalNumber(dateString, { unit: "hour" });
      default:
        return parseNDigits(token.length, dateString);
    }
  }
  validate(_date, value) {
    return value >= 0 && value <= 11;
  }
  set(date, _flags, value) {
    const isPM = date.getHours() >= 12;
    if (isPM && value < 12) {
      date.setHours(value + 12, 0, 0, 0);
    } else {
      date.setHours(value, 0, 0, 0);
    }
    return date;
  }
  incompatibleTokens = ["h", "H", "k", "t", "T"];
};

// node_modules/date-fns/parse/_lib/parsers/Hour1To24Parser.mjs
var Hour1To24Parser = class extends Parser {
  priority = 70;
  parse(dateString, token, match2) {
    switch (token) {
      case "k":
        return parseNumericPattern(numericPatterns.hour24h, dateString);
      case "ko":
        return match2.ordinalNumber(dateString, { unit: "hour" });
      default:
        return parseNDigits(token.length, dateString);
    }
  }
  validate(_date, value) {
    return value >= 1 && value <= 24;
  }
  set(date, _flags, value) {
    const hours = value <= 24 ? value % 24 : value;
    date.setHours(hours, 0, 0, 0);
    return date;
  }
  incompatibleTokens = ["a", "b", "h", "H", "K", "t", "T"];
};

// node_modules/date-fns/parse/_lib/parsers/MinuteParser.mjs
var MinuteParser = class extends Parser {
  priority = 60;
  parse(dateString, token, match2) {
    switch (token) {
      case "m":
        return parseNumericPattern(numericPatterns.minute, dateString);
      case "mo":
        return match2.ordinalNumber(dateString, { unit: "minute" });
      default:
        return parseNDigits(token.length, dateString);
    }
  }
  validate(_date, value) {
    return value >= 0 && value <= 59;
  }
  set(date, _flags, value) {
    date.setMinutes(value, 0, 0);
    return date;
  }
  incompatibleTokens = ["t", "T"];
};

// node_modules/date-fns/parse/_lib/parsers/SecondParser.mjs
var SecondParser = class extends Parser {
  priority = 50;
  parse(dateString, token, match2) {
    switch (token) {
      case "s":
        return parseNumericPattern(numericPatterns.second, dateString);
      case "so":
        return match2.ordinalNumber(dateString, { unit: "second" });
      default:
        return parseNDigits(token.length, dateString);
    }
  }
  validate(_date, value) {
    return value >= 0 && value <= 59;
  }
  set(date, _flags, value) {
    date.setSeconds(value, 0);
    return date;
  }
  incompatibleTokens = ["t", "T"];
};

// node_modules/date-fns/parse/_lib/parsers/FractionOfSecondParser.mjs
var FractionOfSecondParser = class extends Parser {
  priority = 30;
  parse(dateString, token) {
    const valueCallback = (value) => Math.trunc(value * Math.pow(10, -token.length + 3));
    return mapValue(parseNDigits(token.length, dateString), valueCallback);
  }
  set(date, _flags, value) {
    date.setMilliseconds(value);
    return date;
  }
  incompatibleTokens = ["t", "T"];
};

// node_modules/date-fns/parse/_lib/parsers/ISOTimezoneWithZParser.mjs
var ISOTimezoneWithZParser = class extends Parser {
  priority = 10;
  parse(dateString, token) {
    switch (token) {
      case "X":
        return parseTimezonePattern(
          timezonePatterns.basicOptionalMinutes,
          dateString
        );
      case "XX":
        return parseTimezonePattern(timezonePatterns.basic, dateString);
      case "XXXX":
        return parseTimezonePattern(
          timezonePatterns.basicOptionalSeconds,
          dateString
        );
      case "XXXXX":
        return parseTimezonePattern(
          timezonePatterns.extendedOptionalSeconds,
          dateString
        );
      case "XXX":
      default:
        return parseTimezonePattern(timezonePatterns.extended, dateString);
    }
  }
  set(date, flags, value) {
    if (flags.timestampIsSet)
      return date;
    return constructFrom(
      date,
      date.getTime() - getTimezoneOffsetInMilliseconds(date) - value
    );
  }
  incompatibleTokens = ["t", "T", "x"];
};

// node_modules/date-fns/parse/_lib/parsers/ISOTimezoneParser.mjs
var ISOTimezoneParser = class extends Parser {
  priority = 10;
  parse(dateString, token) {
    switch (token) {
      case "x":
        return parseTimezonePattern(
          timezonePatterns.basicOptionalMinutes,
          dateString
        );
      case "xx":
        return parseTimezonePattern(timezonePatterns.basic, dateString);
      case "xxxx":
        return parseTimezonePattern(
          timezonePatterns.basicOptionalSeconds,
          dateString
        );
      case "xxxxx":
        return parseTimezonePattern(
          timezonePatterns.extendedOptionalSeconds,
          dateString
        );
      case "xxx":
      default:
        return parseTimezonePattern(timezonePatterns.extended, dateString);
    }
  }
  set(date, flags, value) {
    if (flags.timestampIsSet)
      return date;
    return constructFrom(
      date,
      date.getTime() - getTimezoneOffsetInMilliseconds(date) - value
    );
  }
  incompatibleTokens = ["t", "T", "X"];
};

// node_modules/date-fns/parse/_lib/parsers/TimestampSecondsParser.mjs
var TimestampSecondsParser = class extends Parser {
  priority = 40;
  parse(dateString) {
    return parseAnyDigitsSigned(dateString);
  }
  set(date, _flags, value) {
    return [constructFrom(date, value * 1e3), { timestampIsSet: true }];
  }
  incompatibleTokens = "*";
};

// node_modules/date-fns/parse/_lib/parsers/TimestampMillisecondsParser.mjs
var TimestampMillisecondsParser = class extends Parser {
  priority = 20;
  parse(dateString) {
    return parseAnyDigitsSigned(dateString);
  }
  set(date, _flags, value) {
    return [constructFrom(date, value), { timestampIsSet: true }];
  }
  incompatibleTokens = "*";
};

// node_modules/date-fns/parse/_lib/parsers.mjs
var parsers = {
  G: new EraParser(),
  y: new YearParser(),
  Y: new LocalWeekYearParser(),
  R: new ISOWeekYearParser(),
  u: new ExtendedYearParser(),
  Q: new QuarterParser(),
  q: new StandAloneQuarterParser(),
  M: new MonthParser(),
  L: new StandAloneMonthParser(),
  w: new LocalWeekParser(),
  I: new ISOWeekParser(),
  d: new DateParser(),
  D: new DayOfYearParser(),
  E: new DayParser(),
  e: new LocalDayParser(),
  c: new StandAloneLocalDayParser(),
  i: new ISODayParser(),
  a: new AMPMParser(),
  b: new AMPMMidnightParser(),
  B: new DayPeriodParser(),
  h: new Hour1to12Parser(),
  H: new Hour0to23Parser(),
  K: new Hour0To11Parser(),
  k: new Hour1To24Parser(),
  m: new MinuteParser(),
  s: new SecondParser(),
  S: new FractionOfSecondParser(),
  X: new ISOTimezoneWithZParser(),
  x: new ISOTimezoneParser(),
  t: new TimestampSecondsParser(),
  T: new TimestampMillisecondsParser()
};

// node_modules/date-fns/startOfHour.mjs
function startOfHour(date) {
  const _date = toDate(date);
  _date.setMinutes(0, 0, 0);
  return _date;
}

// node_modules/date-fns/isToday.mjs
function isToday(date) {
  return isSameDay(date, constructNow(date));
}

// node_modules/date-fns/setDate.mjs
function setDate(date, dayOfMonth) {
  const _date = toDate(date);
  _date.setDate(dayOfMonth);
  return _date;
}

// node_modules/date-fns/setDefaultOptions.mjs
function setDefaultOptions2(options) {
  const result = {};
  const defaultOptions2 = getDefaultOptions();
  for (const property in defaultOptions2) {
    if (Object.prototype.hasOwnProperty.call(defaultOptions2, property)) {
      result[property] = defaultOptions2[property];
    }
  }
  for (const property in options) {
    if (Object.prototype.hasOwnProperty.call(options, property)) {
      if (options[property] === void 0) {
        delete result[property];
      } else {
        result[property] = options[property];
      }
    }
  }
  setDefaultOptions(result);
}

// node_modules/@worktile/gantt/fesm2022/worktile-gantt.mjs
var _c0 = ["bar"];
var _c1 = ["range"];
var _c2 = ["item"];
var _c3 = ["baseline"];
var _c4 = ["group"];
var _c5 = ["groupHeader"];
var _c6 = ["toolbar"];
var _c7 = ["content"];
var _c8 = ["handle"];
function NgxGanttBarComponent_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementContainerStart(0);
    ɵɵelement(1, "span", 9, 10)(3, "span", 9, 10);
    ɵɵelementContainerEnd();
  }
}
function NgxGanttBarComponent_div_3_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 11)(1, "span", 9);
    ɵɵelement(2, "span", 12);
    ɵɵelementEnd();
    ɵɵelementStart(3, "span", 9);
    ɵɵelement(4, "span", 12);
    ɵɵelementEnd()();
  }
}
function NgxGanttBarComponent_div_7_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelement(0, "div", 13);
  }
  if (rf & 2) {
    const ctx_r3 = ɵɵnextContext();
    ɵɵstyleProp("width", ctx_r3.item.progress * 100, "%");
  }
}
function NgxGanttBarComponent_ng_template_8_Template(rf, ctx) {
}
var _c9 = (a0, a1) => ({
  item: a0,
  refs: a1
});
function NgxGanttBaselineComponent_div_0_ng_template_2_Template(rf, ctx) {
}
function NgxGanttBaselineComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 1, 2);
    ɵɵtemplate(2, NgxGanttBaselineComponent_div_0_ng_template_2_Template, 0, 0, "ng-template", 3);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = ɵɵnextContext();
    ɵɵadvance(2);
    ɵɵproperty("ngTemplateOutlet", ctx_r0.template)("ngTemplateOutletContext", ɵɵpureFunction2(2, _c9, ctx_r0.baselineItem.origin, ctx_r0.baselineItem.refs));
  }
}
function GanttCalendarGridComponent_span_1_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelement(0, "span", 5);
  }
}
function GanttCalendarGridComponent__svg_g_4__svg_line_1_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵnamespaceSVG();
    ɵɵelement(0, "line", 7);
  }
  if (rf & 2) {
    const i_r5 = ctx.index;
    const ctx_r3 = ɵɵnextContext(2);
    ɵɵattribute("x1", (i_r5 + 1) * ctx_r3.view.cellWidth)("x2", (i_r5 + 1) * ctx_r3.view.cellWidth)("y1", 0)("y2", ctx_r3.mainHeight);
  }
}
function GanttCalendarGridComponent__svg_g_4_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵnamespaceSVG();
    ɵɵelementStart(0, "g");
    ɵɵtemplate(1, GanttCalendarGridComponent__svg_g_4__svg_line_1_Template, 1, 4, "line", 6);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = ɵɵnextContext();
    ɵɵadvance();
    ɵɵproperty("ngForOf", ctx_r1.view.secondaryDatePoints)("ngForTrackBy", ctx_r1.trackBy);
  }
}
function GanttCalendarGridComponent__svg_line_6_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵnamespaceSVG();
    ɵɵelement(0, "line", 8);
  }
  if (rf & 2) {
    const i_r7 = ctx.index;
    const ctx_r2 = ɵɵnextContext();
    ɵɵattribute("x1", (i_r7 + 1) * ctx_r2.view.primaryWidth)("x2", (i_r7 + 1) * ctx_r2.view.primaryWidth)("y1", 0)("y2", ctx_r2.mainHeight);
  }
}
function GanttCalendarHeaderComponent__svg_text_4_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵnamespaceSVG();
    ɵɵelementStart(0, "text", 6);
    ɵɵtext(1);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const point_r3 = ctx.$implicit;
    ɵɵclassProp("today", point_r3.additions == null ? null : point_r3.additions.isToday)("weekend", point_r3.additions == null ? null : point_r3.additions.isWeekend);
    ɵɵproperty("ngStyle", point_r3.style);
    ɵɵattribute("x", point_r3.x)("y", point_r3.y);
    ɵɵadvance();
    ɵɵtextInterpolate1(" ", point_r3.text, " ");
  }
}
function GanttCalendarHeaderComponent__svg_ng_container_5_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵnamespaceSVG();
    ɵɵelementContainerStart(0);
    ɵɵelementStart(1, "text", 7);
    ɵɵtext(2);
    ɵɵelementEnd();
    ɵɵelementContainerEnd();
  }
  if (rf & 2) {
    const point_r4 = ctx.$implicit;
    ɵɵadvance();
    ɵɵclassProp("today", point_r4.additions == null ? null : point_r4.additions.isToday)("weekend", point_r4.additions == null ? null : point_r4.additions.isWeekend);
    ɵɵproperty("ngStyle", point_r4.style);
    ɵɵattribute("x", point_r4.x)("y", point_r4.y);
    ɵɵadvance();
    ɵɵtextInterpolate1(" ", point_r4.text, " ");
  }
}
function GanttCalendarHeaderComponent__svg_line_7_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵnamespaceSVG();
    ɵɵelement(0, "line", 8);
  }
  if (rf & 2) {
    const i_r6 = ctx.index;
    const ctx_r2 = ɵɵnextContext();
    ɵɵattribute("x1", (i_r6 + 1) * ctx_r2.view.primaryWidth)("x2", (i_r6 + 1) * ctx_r2.view.primaryWidth)("y1", 0)("y2", ctx_r2.headerHeight);
  }
}
function GanttLinksComponent__svg_ng_container_1__svg_defs_4__svg_marker_1_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵnamespaceSVG();
    ɵɵelementStart(0, "marker", 8);
    ɵɵelement(1, "path", 9);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const ctx_r7 = ɵɵnextContext(2);
    const i_r2 = ctx_r7.index;
    const link_r1 = ctx_r7.$implicit;
    ɵɵproperty("id", "triangle" + i_r2);
    ɵɵadvance();
    ɵɵattribute("fill", link_r1.color)("stroke", link_r1.color);
  }
}
function GanttLinksComponent__svg_ng_container_1__svg_defs_4__svg_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵnamespaceSVG();
    ɵɵelementStart(0, "marker", 10);
    ɵɵelement(1, "path", 9);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const ctx_r8 = ɵɵnextContext(2);
    const i_r2 = ctx_r8.index;
    const link_r1 = ctx_r8.$implicit;
    ɵɵproperty("id", "triangle" + i_r2);
    ɵɵadvance();
    ɵɵattribute("fill", link_r1.color)("stroke", link_r1.color);
  }
}
function GanttLinksComponent__svg_ng_container_1__svg_defs_4_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵnamespaceSVG();
    ɵɵelementStart(0, "defs");
    ɵɵtemplate(1, GanttLinksComponent__svg_ng_container_1__svg_defs_4__svg_marker_1_Template, 2, 3, "marker", 6)(2, GanttLinksComponent__svg_ng_container_1__svg_defs_4__svg_ng_template_2_Template, 2, 3, "ng-template", null, 7, ɵɵtemplateRefExtractor);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const _r6 = ɵɵreference(3);
    const link_r1 = ɵɵnextContext().$implicit;
    const ctx_r3 = ɵɵnextContext();
    ɵɵadvance();
    ɵɵproperty("ngIf", link_r1.type === ctx_r3.ganttLinkTypes.sf)("ngIfElse", _r6);
  }
}
function GanttLinksComponent__svg_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = ɵɵgetCurrentView();
    ɵɵnamespaceSVG();
    ɵɵelementContainerStart(0);
    ɵɵelement(1, "path", 3);
    ɵɵelementStart(2, "g")(3, "path", 4);
    ɵɵlistener("click", function GanttLinksComponent__svg_ng_container_1_Template__svg_path_click_3_listener($event) {
      const restoredCtx = ɵɵrestoreView(_r11);
      const link_r1 = restoredCtx.$implicit;
      const ctx_r10 = ɵɵnextContext();
      return ɵɵresetView(ctx_r10.onLineClick($event, link_r1));
    })("mouseenter", function GanttLinksComponent__svg_ng_container_1_Template__svg_path_mouseenter_3_listener() {
      const restoredCtx = ɵɵrestoreView(_r11);
      const link_r1 = restoredCtx.$implicit;
      const i_r2 = restoredCtx.index;
      const ctx_r12 = ɵɵnextContext();
      return ɵɵresetView(ctx_r12.mouseEnterPath(link_r1, i_r2));
    })("mouseleave", function GanttLinksComponent__svg_ng_container_1_Template__svg_path_mouseleave_3_listener() {
      const restoredCtx = ɵɵrestoreView(_r11);
      const link_r1 = restoredCtx.$implicit;
      const ctx_r13 = ɵɵnextContext();
      return ɵɵresetView(ctx_r13.mouseLeavePath(link_r1));
    });
    ɵɵelementEnd()();
    ɵɵtemplate(4, GanttLinksComponent__svg_ng_container_1__svg_defs_4_Template, 4, 2, "defs", 5);
    ɵɵelementContainerEnd();
  }
  if (rf & 2) {
    const link_r1 = ctx.$implicit;
    const i_r2 = ctx.index;
    const ctx_r0 = ɵɵnextContext();
    ɵɵadvance();
    ɵɵattribute("d", link_r1.path)("stroke", link_r1.color)("style", link_r1.type === ctx_r0.ganttLinkTypes.sf ? "marker-start: url(#triangle" + i_r2 + ")" : "marker-end: url(#triangle" + i_r2 + ")", ɵɵsanitizeStyle);
    ɵɵadvance(2);
    ɵɵattribute("d", link_r1.path);
    ɵɵadvance();
    ɵɵproperty("ngIf", ctx_r0.showArrow);
  }
}
function NgxGanttRangeComponent_ng_container_0_div_2_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelement(0, "div", 6);
  }
  if (rf & 2) {
    const ctx_r1 = ɵɵnextContext(2);
    ɵɵstyleProp("width", ctx_r1.item.progress * 100, "%");
  }
}
function NgxGanttRangeComponent_ng_container_0_ng_template_5_Template(rf, ctx) {
}
function NgxGanttRangeComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementContainerStart(0);
    ɵɵelementStart(1, "div", 1);
    ɵɵtemplate(2, NgxGanttRangeComponent_ng_container_0_div_2_Template, 1, 2, "div", 2);
    ɵɵelementEnd();
    ɵɵelement(3, "div", 3)(4, "div", 4);
    ɵɵtemplate(5, NgxGanttRangeComponent_ng_container_0_ng_template_5_Template, 0, 0, "ng-template", 5);
    ɵɵelementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r0 = ɵɵnextContext();
    ɵɵadvance(2);
    ɵɵproperty("ngIf", ctx_r0.item.progress >= 0);
    ɵɵadvance(3);
    ɵɵproperty("ngTemplateOutlet", ctx_r0.template)("ngTemplateOutletContext", ɵɵpureFunction2(3, _c9, ctx_r0.item.origin, ctx_r0.item.refs));
  }
}
function GanttMainComponent_ng_container_2_div_1_ng_template_1_Template(rf, ctx) {
}
var _c10 = (a0) => ({
  group: a0
});
function GanttMainComponent_ng_container_2_div_1_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 5);
    ɵɵtemplate(1, GanttMainComponent_ng_container_2_div_1_ng_template_1_Template, 0, 0, "ng-template", 6);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const data_r1 = ɵɵnextContext().$implicit;
    const ctx_r2 = ɵɵnextContext();
    ɵɵproperty("ngClass", data_r1.class);
    ɵɵadvance();
    ɵɵproperty("ngTemplateOutlet", ctx_r2.groupHeaderTemplate)("ngTemplateOutletContext", ɵɵpureFunction1(3, _c10, data_r1));
  }
}
function GanttMainComponent_ng_container_2_div_2_ng_container_1_ng_template_1_Template(rf, ctx) {
}
var _c11 = (a0, a1, a2, a3) => ({
  item: a0,
  refs: a1,
  baseline: a2,
  baselineRefs: a3
});
function GanttMainComponent_ng_container_2_div_2_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementContainerStart(0);
    ɵɵtemplate(1, GanttMainComponent_ng_container_2_div_2_ng_container_1_ng_template_1_Template, 0, 0, "ng-template", 6);
    ɵɵelementContainerEnd();
  }
  if (rf & 2) {
    const data_r1 = ɵɵnextContext(2).$implicit;
    const ctx_r6 = ɵɵnextContext();
    ɵɵadvance();
    ɵɵproperty("ngTemplateOutlet", ctx_r6.itemTemplate)("ngTemplateOutletContext", ɵɵpureFunction4(2, _c11, data_r1.origin, data_r1.refs, ctx_r6.ganttUpper.baselineItemsMap[data_r1.id] == null ? null : ctx_r6.ganttUpper.baselineItemsMap[data_r1.id].origin, ctx_r6.ganttUpper.baselineItemsMap[data_r1.id] == null ? null : ctx_r6.ganttUpper.baselineItemsMap[data_r1.id].refs));
  }
}
function GanttMainComponent_ng_container_2_div_2_ng_container_3_gantt_range_1_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelement(0, "gantt-range", 12);
  }
  if (rf & 2) {
    const data_r1 = ɵɵnextContext(3).$implicit;
    const ctx_r10 = ɵɵnextContext();
    ɵɵproperty("template", ctx_r10.rangeTemplate)("item", data_r1);
  }
}
function GanttMainComponent_ng_container_2_div_2_ng_container_3_gantt_bar_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "gantt-bar", 13);
    ɵɵlistener("barClick", function GanttMainComponent_ng_container_2_div_2_ng_container_3_gantt_bar_3_Template_gantt_bar_barClick_0_listener($event) {
      ɵɵrestoreView(_r15);
      const ctx_r14 = ɵɵnextContext(4);
      return ɵɵresetView(ctx_r14.barClick.emit($event));
    });
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const data_r1 = ɵɵnextContext(3).$implicit;
    const ctx_r11 = ɵɵnextContext();
    ɵɵproperty("item", data_r1)("template", ctx_r11.barTemplate);
  }
}
function GanttMainComponent_ng_container_2_div_2_ng_container_3_gantt_baseline_5_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelement(0, "gantt-baseline", 14);
  }
  if (rf & 2) {
    const data_r1 = ɵɵnextContext(3).$implicit;
    const ctx_r12 = ɵɵnextContext();
    ɵɵproperty("baselineItem", ctx_r12.ganttUpper.baselineItemsMap[data_r1.id])("template", ctx_r12.baselineTemplate);
  }
}
function GanttMainComponent_ng_container_2_div_2_ng_container_3_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementContainerStart(0);
    ɵɵtemplate(1, GanttMainComponent_ng_container_2_div_2_ng_container_3_gantt_range_1_Template, 1, 2, "gantt-range", 9);
    ɵɵpipe(2, "isGanttRangeItem");
    ɵɵtemplate(3, GanttMainComponent_ng_container_2_div_2_ng_container_3_gantt_bar_3_Template, 1, 2, "gantt-bar", 10);
    ɵɵpipe(4, "isGanttBarItem");
    ɵɵtemplate(5, GanttMainComponent_ng_container_2_div_2_ng_container_3_gantt_baseline_5_Template, 1, 2, "gantt-baseline", 11);
    ɵɵelementContainerEnd();
  }
  if (rf & 2) {
    const data_r1 = ɵɵnextContext(2).$implicit;
    const ctx_r7 = ɵɵnextContext();
    ɵɵadvance();
    ɵɵproperty("ngIf", ɵɵpipeBind1(2, 3, data_r1.type));
    ɵɵadvance(2);
    ɵɵproperty("ngIf", ɵɵpipeBind1(4, 5, data_r1.type));
    ɵɵadvance(2);
    ɵɵproperty("ngIf", ctx_r7.ganttUpper.baselineItemsMap[data_r1.id]);
  }
}
function GanttMainComponent_ng_container_2_div_2_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 7);
    ɵɵtemplate(1, GanttMainComponent_ng_container_2_div_2_ng_container_1_Template, 2, 7, "ng-container", 8);
    ɵɵpipe(2, "isGanttCustomItem");
    ɵɵtemplate(3, GanttMainComponent_ng_container_2_div_2_ng_container_3_Template, 6, 7, "ng-container", 8);
    ɵɵpipe(4, "isGanttRangeItem");
    ɵɵpipe(5, "isGanttBarItem");
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const data_r1 = ɵɵnextContext().$implicit;
    const ctx_r3 = ɵɵnextContext();
    ɵɵstyleProp("height", ctx_r3.ganttUpper.styles.lineHeight, "px");
    ɵɵclassProp("gantt-main-item-active", ctx_r3.ganttUpper.isSelected(data_r1.id));
    ɵɵadvance();
    ɵɵproperty("ngIf", ɵɵpipeBind1(2, 6, data_r1.type));
    ɵɵadvance(2);
    ɵɵproperty("ngIf", ɵɵpipeBind1(4, 8, data_r1.type) || ɵɵpipeBind1(5, 10, data_r1.type));
  }
}
function GanttMainComponent_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementContainerStart(0);
    ɵɵtemplate(1, GanttMainComponent_ng_container_2_div_1_Template, 2, 5, "div", 3)(2, GanttMainComponent_ng_container_2_div_2_Template, 6, 12, "div", 4);
    ɵɵelementContainerEnd();
  }
  if (rf & 2) {
    const data_r1 = ctx.$implicit;
    ɵɵadvance();
    ɵɵproperty("ngIf", data_r1.items);
    ɵɵadvance();
    ɵɵproperty("ngIf", !data_r1.items);
  }
}
var _c12 = ["resizeLine"];
function GanttTableHeaderComponent_div_1_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementContainer(0, 9);
  }
  if (rf & 2) {
    const column_r2 = ɵɵnextContext().$implicit;
    ɵɵproperty("ngTemplateOutlet", column_r2.headerTemplateRef);
  }
}
function GanttTableHeaderComponent_div_1_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵtext(0);
  }
  if (rf & 2) {
    const column_r2 = ɵɵnextContext().$implicit;
    ɵɵtextInterpolate1(" ", column_r2.name, " ");
  }
}
function GanttTableHeaderComponent_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "div", 5);
    ɵɵtemplate(1, GanttTableHeaderComponent_div_1_ng_container_1_Template, 1, 1, "ng-container", 6)(2, GanttTableHeaderComponent_div_1_ng_template_2_Template, 1, 1, "ng-template", null, 7, ɵɵtemplateRefExtractor);
    ɵɵelementStart(4, "div", 8);
    ɵɵlistener("cdkDragMoved", function GanttTableHeaderComponent_div_1_Template_div_cdkDragMoved_4_listener($event) {
      const restoredCtx = ɵɵrestoreView(_r10);
      const column_r2 = restoredCtx.$implicit;
      const ctx_r9 = ɵɵnextContext();
      return ɵɵresetView(ctx_r9.onResizeMoved($event, column_r2));
    })("cdkDragStarted", function GanttTableHeaderComponent_div_1_Template_div_cdkDragStarted_4_listener($event) {
      ɵɵrestoreView(_r10);
      const ctx_r11 = ɵɵnextContext();
      return ɵɵresetView(ctx_r11.onResizeStarted($event));
    })("cdkDragEnded", function GanttTableHeaderComponent_div_1_Template_div_cdkDragEnded_4_listener($event) {
      const restoredCtx = ɵɵrestoreView(_r10);
      const column_r2 = restoredCtx.$implicit;
      const ctx_r12 = ɵɵnextContext();
      return ɵɵresetView(ctx_r12.onResizeEnded($event, column_r2));
    });
    ɵɵelementEnd()();
  }
  if (rf & 2) {
    const column_r2 = ctx.$implicit;
    const _r6 = ɵɵreference(3);
    ɵɵstyleProp("width", column_r2.columnWidth);
    ɵɵadvance();
    ɵɵproperty("ngIf", column_r2.headerTemplateRef)("ngIfElse", _r6);
  }
}
function GanttTableBodyComponent_ng_container_1_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementContainerStart(0);
    ɵɵelement(1, "gantt-icon", 3);
    ɵɵelementStart(2, "div", 4);
    ɵɵtext(3, "没有数据");
    ɵɵelementEnd();
    ɵɵelementContainerEnd();
  }
}
function GanttTableBodyComponent_ng_container_1_ng_template_2_Template(rf, ctx) {
}
function GanttTableBodyComponent_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementContainerStart(0);
    ɵɵtemplate(1, GanttTableBodyComponent_ng_container_1_ng_container_1_Template, 4, 0, "ng-container", 1)(2, GanttTableBodyComponent_ng_container_1_ng_template_2_Template, 0, 0, "ng-template", 2);
    ɵɵelementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r0 = ɵɵnextContext();
    ɵɵadvance();
    ɵɵproperty("ngIf", !ctx_r0.emptyTemplate);
    ɵɵadvance();
    ɵɵproperty("ngTemplateOutlet", ctx_r0.emptyTemplate);
  }
}
function GanttTableBodyComponent_ng_container_2_ng_container_1_div_1_ng_container_3_ng_template_1_Template(rf, ctx) {
}
var _c13 = (a0, a1) => ({
  $implicit: a0,
  group: a1
});
function GanttTableBodyComponent_ng_container_2_ng_container_1_div_1_ng_container_3_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementContainerStart(0);
    ɵɵtemplate(1, GanttTableBodyComponent_ng_container_2_ng_container_1_div_1_ng_container_3_ng_template_1_Template, 0, 0, "ng-template", 13);
    ɵɵelementContainerEnd();
  }
  if (rf & 2) {
    const item_r5 = ɵɵnextContext(2).$implicit;
    const ctx_r8 = ɵɵnextContext(2);
    ɵɵadvance();
    ɵɵproperty("ngTemplateOutlet", ctx_r8.groupTemplate)("ngTemplateOutletContext", ɵɵpureFunction2(2, _c13, item_r5.origin, item_r5.origin));
  }
}
function GanttTableBodyComponent_ng_container_2_ng_container_1_div_1_ng_template_4_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "span", 14);
    ɵɵtext(1);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const item_r5 = ɵɵnextContext(2).$implicit;
    ɵɵadvance();
    ɵɵtextInterpolate(item_r5.title);
  }
}
function GanttTableBodyComponent_ng_container_2_ng_container_1_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "div", 8)(1, "div", 9);
    ɵɵlistener("click", function GanttTableBodyComponent_ng_container_2_ng_container_1_div_1_Template_div_click_1_listener() {
      ɵɵrestoreView(_r16);
      const item_r5 = ɵɵnextContext().$implicit;
      const ctx_r14 = ɵɵnextContext(2);
      return ɵɵresetView(ctx_r14.expandGroup(item_r5));
    });
    ɵɵelement(2, "gantt-icon", 10);
    ɵɵtemplate(3, GanttTableBodyComponent_ng_container_2_ng_container_1_div_1_ng_container_3_Template, 2, 5, "ng-container", 11)(4, GanttTableBodyComponent_ng_container_2_ng_container_1_div_1_ng_template_4_Template, 2, 1, "ng-template", null, 12, ɵɵtemplateRefExtractor);
    ɵɵelementEnd()();
  }
  if (rf & 2) {
    const _r10 = ɵɵreference(5);
    const item_r5 = ɵɵnextContext().$implicit;
    const ctx_r6 = ɵɵnextContext(2);
    ɵɵproperty("ngClass", item_r5.class);
    ɵɵadvance();
    ɵɵclassProp("expanded", item_r5.expanded);
    ɵɵadvance();
    ɵɵproperty("iconName", item_r5.expanded ? "angle-down" : "angle-right");
    ɵɵadvance();
    ɵɵproperty("ngIf", ctx_r6.groupTemplate)("ngIfElse", _r10);
  }
}
function GanttTableBodyComponent_ng_container_2_ng_container_1_div_2_ng_template_2_Template(rf, ctx) {
}
function GanttTableBodyComponent_ng_container_2_ng_container_1_div_2_div_3_gantt_icon_1_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelement(0, "gantt-icon", 21);
  }
  if (rf & 2) {
    const item_r5 = ɵɵnextContext(3).$implicit;
    const ctx_r23 = ɵɵnextContext(2);
    ɵɵproperty("cdkDragHandleDisabled", ctx_r23.draggable && item_r5.itemDraggable === false || !ctx_r23.draggable);
  }
}
function GanttTableBodyComponent_ng_container_2_ng_container_1_div_2_div_3_div_2_ng_container_1_gantt_icon_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r32 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "gantt-icon", 25);
    ɵɵlistener("click", function GanttTableBodyComponent_ng_container_2_ng_container_1_div_2_div_3_div_2_ng_container_1_gantt_icon_1_Template_gantt_icon_click_0_listener($event) {
      ɵɵrestoreView(_r32);
      const item_r5 = ɵɵnextContext(5).$implicit;
      const ctx_r30 = ɵɵnextContext(2);
      return ɵɵresetView(ctx_r30.expandChildren($event, item_r5));
    });
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const item_r5 = ɵɵnextContext(5).$implicit;
    ɵɵproperty("iconName", item_r5.expanded ? "angle-down" : "angle-right");
  }
}
function GanttTableBodyComponent_ng_container_2_ng_container_1_div_2_div_3_div_2_ng_container_1_gantt_icon_2_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelement(0, "gantt-icon", 26);
  }
  if (rf & 2) {
    ɵɵproperty("iconName", "loading");
  }
}
function GanttTableBodyComponent_ng_container_2_ng_container_1_div_2_div_3_div_2_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementContainerStart(0);
    ɵɵtemplate(1, GanttTableBodyComponent_ng_container_2_ng_container_1_div_2_div_3_div_2_ng_container_1_gantt_icon_1_Template, 1, 1, "gantt-icon", 23)(2, GanttTableBodyComponent_ng_container_2_ng_container_1_div_2_div_3_div_2_ng_container_1_gantt_icon_2_Template, 1, 1, "gantt-icon", 24);
    ɵɵelementContainerEnd();
  }
  if (rf & 2) {
    const item_r5 = ɵɵnextContext(4).$implicit;
    ɵɵadvance();
    ɵɵproperty("ngIf", !item_r5.loading);
    ɵɵadvance();
    ɵɵproperty("ngIf", item_r5.loading);
  }
}
function GanttTableBodyComponent_ng_container_2_ng_container_1_div_2_div_3_div_2_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 22);
    ɵɵtemplate(1, GanttTableBodyComponent_ng_container_2_ng_container_1_div_2_div_3_div_2_ng_container_1_Template, 3, 2, "ng-container", 1);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const item_r5 = ɵɵnextContext(3).$implicit;
    const ctx_r24 = ɵɵnextContext(2);
    ɵɵstyleProp("margin-left", item_r5.level * 20, "px");
    ɵɵadvance();
    ɵɵproperty("ngIf", item_r5.level < ctx_r24.gantt.maxLevel - 1 && (ctx_r24.gantt.async && item_r5.expandable || (item_r5.children == null ? null : item_r5.children.length) > 0));
  }
}
function GanttTableBodyComponent_ng_container_2_ng_container_1_div_2_div_3_ng_template_4_Template(rf, ctx) {
}
var _c14 = (a0, a1) => ({
  $implicit: a0,
  item: a1
});
function GanttTableBodyComponent_ng_container_2_ng_container_1_div_2_div_3_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 17);
    ɵɵtemplate(1, GanttTableBodyComponent_ng_container_2_ng_container_1_div_2_div_3_gantt_icon_1_Template, 1, 1, "gantt-icon", 18)(2, GanttTableBodyComponent_ng_container_2_ng_container_1_div_2_div_3_div_2_Template, 2, 3, "div", 19);
    ɵɵelementStart(3, "div", 20);
    ɵɵtemplate(4, GanttTableBodyComponent_ng_container_2_ng_container_1_div_2_div_3_ng_template_4_Template, 0, 0, "ng-template", 13);
    ɵɵelementEnd()();
  }
  if (rf & 2) {
    const column_r21 = ctx.$implicit;
    const first_r22 = ctx.first;
    const item_r5 = ɵɵnextContext(2).$implicit;
    const ctx_r19 = ɵɵnextContext(2);
    ɵɵstyleProp("width", column_r21.columnWidth);
    ɵɵproperty("classList", column_r21.classList);
    ɵɵadvance();
    ɵɵproperty("ngIf", first_r22 && ctx_r19.draggable);
    ɵɵadvance();
    ɵɵproperty("ngIf", (column_r21 == null ? null : column_r21.showExpandIcon) || !ctx_r19.hasExpandIcon && first_r22);
    ɵɵadvance(2);
    ɵɵproperty("ngTemplateOutlet", column_r21.templateRef)("ngTemplateOutletContext", ɵɵpureFunction2(7, _c14, item_r5.origin, item_r5.origin));
  }
}
function GanttTableBodyComponent_ng_container_2_ng_container_1_div_2_ng_template_4_Template(rf, ctx) {
}
function GanttTableBodyComponent_ng_container_2_ng_container_1_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r39 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "div", 15);
    ɵɵlistener("click", function GanttTableBodyComponent_ng_container_2_ng_container_1_div_2_Template_div_click_0_listener($event) {
      ɵɵrestoreView(_r39);
      const item_r5 = ɵɵnextContext().$implicit;
      const ctx_r37 = ɵɵnextContext(2);
      return ɵɵresetView(ctx_r37.itemClick.emit({
        event: $event,
        selectedValue: item_r5.origin
      }));
    })("cdkDragStarted", function GanttTableBodyComponent_ng_container_2_ng_container_1_div_2_Template_div_cdkDragStarted_0_listener($event) {
      ɵɵrestoreView(_r39);
      const ctx_r40 = ɵɵnextContext(3);
      return ɵɵresetView(ctx_r40.onItemDragStarted($event));
    })("cdkDragEnded", function GanttTableBodyComponent_ng_container_2_ng_container_1_div_2_Template_div_cdkDragEnded_0_listener($event) {
      ɵɵrestoreView(_r39);
      const ctx_r41 = ɵɵnextContext(3);
      return ɵɵresetView(ctx_r41.onItemDragEnded($event));
    })("cdkDragMoved", function GanttTableBodyComponent_ng_container_2_ng_container_1_div_2_Template_div_cdkDragMoved_0_listener($event) {
      ɵɵrestoreView(_r39);
      const ctx_r42 = ɵɵnextContext(3);
      return ɵɵresetView(ctx_r42.emitItemDragMoved($event));
    });
    ɵɵpipe(1, "isGanttRangeItem");
    ɵɵtemplate(2, GanttTableBodyComponent_ng_container_2_ng_container_1_div_2_ng_template_2_Template, 0, 0, "ng-template", 13)(3, GanttTableBodyComponent_ng_container_2_ng_container_1_div_2_div_3_Template, 5, 10, "div", 16)(4, GanttTableBodyComponent_ng_container_2_ng_container_1_div_2_ng_template_4_Template, 0, 0, "ng-template", 13);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const item_r5 = ɵɵnextContext().$implicit;
    const ctx_r7 = ɵɵnextContext(2);
    ɵɵstyleProp("height", ctx_r7.gantt.styles.lineHeight, "px")("line-height", ctx_r7.gantt.styles.lineHeight, "px");
    ɵɵclassProp("gantt-table-item-with-group", ctx_r7.hasGroup)("gantt-table-item-first-level-group", item_r5.level === 0 && ɵɵpipeBind1(1, 17, item_r5.type))("gantt-table-item-active", ctx_r7.ganttUpper.isSelected(item_r5.id));
    ɵɵproperty("cdkDragData", item_r5)("cdkDragDisabled", ctx_r7.draggable && item_r5.itemDraggable === false || !ctx_r7.draggable);
    ɵɵadvance(2);
    ɵɵproperty("ngTemplateOutlet", ctx_r7.rowBeforeTemplate)("ngTemplateOutletContext", ɵɵpureFunction2(19, _c14, item_r5.origin, item_r5.origin));
    ɵɵadvance();
    ɵɵproperty("ngForOf", ctx_r7.columns);
    ɵɵadvance();
    ɵɵproperty("ngTemplateOutlet", ctx_r7.rowAfterTemplate)("ngTemplateOutletContext", ɵɵpureFunction2(22, _c14, item_r5.origin, item_r5.origin));
  }
}
function GanttTableBodyComponent_ng_container_2_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementContainerStart(0);
    ɵɵtemplate(1, GanttTableBodyComponent_ng_container_2_ng_container_1_div_1_Template, 6, 6, "div", 6)(2, GanttTableBodyComponent_ng_container_2_ng_container_1_div_2_Template, 5, 25, "div", 7);
    ɵɵelementContainerEnd();
  }
  if (rf & 2) {
    const item_r5 = ctx.$implicit;
    ɵɵadvance();
    ɵɵproperty("ngIf", item_r5.items);
    ɵɵadvance();
    ɵɵproperty("ngIf", !item_r5.items);
  }
}
function GanttTableBodyComponent_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementContainerStart(0);
    ɵɵtemplate(1, GanttTableBodyComponent_ng_container_2_ng_container_1_Template, 3, 2, "ng-container", 5);
    ɵɵelementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = ɵɵnextContext();
    ɵɵadvance();
    ɵɵproperty("ngForOf", ctx_r1.viewportItems)("ngForTrackBy", ctx_r1.trackBy);
  }
}
function NgxGanttToolbarComponent_ng_container_1_div_1_ng_container_1_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "div", 7);
    ɵɵlistener("click", function NgxGanttToolbarComponent_ng_container_1_div_1_ng_container_1_div_1_Template_div_click_0_listener() {
      ɵɵrestoreView(_r8);
      const view_r4 = ɵɵnextContext().$implicit;
      const ctx_r6 = ɵɵnextContext(3);
      return ɵɵresetView(ctx_r6.selectView(view_r4));
    });
    ɵɵtext(1);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const view_r4 = ɵɵnextContext().$implicit;
    const ctx_r5 = ɵɵnextContext(3);
    ɵɵclassProp("active", view_r4 === ctx_r5.ganttUpper.viewType);
    ɵɵadvance();
    ɵɵtextInterpolate1(" ", ctx_r5.ganttViewsMap[view_r4].name, " ");
  }
}
function NgxGanttToolbarComponent_ng_container_1_div_1_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementContainerStart(0);
    ɵɵtemplate(1, NgxGanttToolbarComponent_ng_container_1_div_1_ng_container_1_div_1_Template, 2, 3, "div", 6);
    ɵɵelementContainerEnd();
  }
  if (rf & 2) {
    const view_r4 = ctx.$implicit;
    const ctx_r3 = ɵɵnextContext(3);
    ɵɵadvance();
    ɵɵproperty("ngIf", ctx_r3.ganttViewsMap[view_r4]);
  }
}
function NgxGanttToolbarComponent_ng_container_1_div_1_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 4);
    ɵɵtemplate(1, NgxGanttToolbarComponent_ng_container_1_div_1_ng_container_1_Template, 2, 1, "ng-container", 5);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = ɵɵnextContext(2);
    ɵɵadvance();
    ɵɵproperty("ngForOf", ctx_r2.ganttUpper.toolbarOptions == null ? null : ctx_r2.ganttUpper.toolbarOptions.viewTypes);
  }
}
function NgxGanttToolbarComponent_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementContainerStart(0);
    ɵɵtemplate(1, NgxGanttToolbarComponent_ng_container_1_div_1_Template, 2, 1, "div", 3);
    ɵɵelementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r0 = ɵɵnextContext();
    ɵɵadvance();
    ɵɵproperty("ngIf", ctx_r0.ganttUpper.toolbarOptions == null ? null : ctx_r0.ganttUpper.toolbarOptions.viewTypes == null ? null : ctx_r0.ganttUpper.toolbarOptions.viewTypes.length);
  }
}
function NgxGanttToolbarComponent_ng_template_2_Template(rf, ctx) {
}
var _c15 = ["sideTemplate"];
var _c16 = ["mainTemplate"];
function NgxGanttRootComponent_div_0_ng_template_2_Template(rf, ctx) {
}
function NgxGanttRootComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 3)(1, "div", 4);
    ɵɵtemplate(2, NgxGanttRootComponent_div_0_ng_template_2_Template, 0, 0, "ng-template", 5);
    ɵɵelementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = ɵɵnextContext();
    ɵɵstyleProp("width", ctx_r0.sideWidth, "px")("padding-bottom", ctx_r0.horizontalScrollbarHeight, "px");
    ɵɵadvance(2);
    ɵɵproperty("ngTemplateOutlet", ctx_r0.sideTemplate);
  }
}
function NgxGanttRootComponent_div_1_ng_template_5_Template(rf, ctx) {
}
function NgxGanttRootComponent_div_1_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 6);
    ɵɵelement(1, "gantt-calendar-header")(2, "gantt-calendar-grid")(3, "gantt-drag-backdrop");
    ɵɵelementStart(4, "div", 7);
    ɵɵtemplate(5, NgxGanttRootComponent_div_1_ng_template_5_Template, 0, 0, "ng-template", 5);
    ɵɵelementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = ɵɵnextContext();
    ɵɵadvance();
    ɵɵstyleProp("padding-right", ctx_r1.verticalScrollbarWidth, "px");
    ɵɵadvance();
    ɵɵstyleProp("padding-right", ctx_r1.verticalScrollbarWidth, "px")("padding-bottom", ctx_r1.horizontalScrollbarHeight, "px");
    ɵɵadvance(3);
    ɵɵproperty("ngTemplateOutlet", ctx_r1.mainTemplate);
  }
}
function NgxGanttRootComponent_gantt_toolbar_3_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelement(0, "gantt-toolbar", 8);
  }
  if (rf & 2) {
    const ctx_r2 = ɵɵnextContext();
    ɵɵproperty("template", ctx_r2.ganttUpper.toolbarTemplate);
  }
}
var _c17 = ["*"];
var _c18 = ["cell"];
var _c19 = ["header"];
var _c20 = ["rowBeforeSlot"];
var _c21 = ["rowAfterSlot"];
var _c22 = ["tableEmpty"];
var _c23 = ["tableFooter"];
var _c24 = ["footer"];
var _c25 = ["ganttRoot"];
function NgxGanttComponent_gantt_loader_7_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelement(0, "gantt-loader");
  }
}
function NgxGanttComponent_ng_container_9_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementContainer(0);
  }
}
function NgxGanttComponent_div_24_ng_template_1_Template(rf, ctx) {
}
var _c26 = (a0) => ({
  columns: a0
});
function NgxGanttComponent_div_24_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 22);
    ɵɵtemplate(1, NgxGanttComponent_div_24_ng_template_1_Template, 0, 0, "ng-template", 23);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const ctx_r4 = ɵɵnextContext();
    const _r1 = ɵɵreference(4);
    ɵɵstyleProp("width", _r1.tableWidth + 1, "px");
    ɵɵadvance();
    ɵɵproperty("ngTemplateOutlet", ctx_r4.table == null ? null : ctx_r4.table.tableFooterTemplate)("ngTemplateOutletContext", ɵɵpureFunction1(4, _c26, ctx_r4.columns));
  }
}
function NgxGanttComponent_div_25_ng_template_1_Template(rf, ctx) {
}
function NgxGanttComponent_div_25_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementStart(0, "div", 24);
    ɵɵtemplate(1, NgxGanttComponent_div_25_ng_template_1_Template, 0, 0, "ng-template", 25);
    ɵɵelementEnd();
  }
  if (rf & 2) {
    const ctx_r5 = ɵɵnextContext();
    ɵɵadvance();
    ɵɵproperty("ngTemplateOutlet", ctx_r5.footerTemplate);
  }
}
var _c27 = (a0, a1, a2) => ({
  "gantt-normal-viewport": a0,
  "gantt-scroll-container": a1,
  "with-footer": a2
});
var GanttDatePoint = class {
  constructor(start, text, x, y, additions, style) {
    this.start = start;
    this.text = text;
    this.x = x;
    this.y = y;
    this.additions = additions;
    this.style = style;
  }
};
var GanttDragEvent = class {
};
var GanttTableEvent = class {
};
var GanttLinkDragEvent = class {
};
var GanttLoadOnScrollEvent = class {
};
var GanttLineClickEvent = class {
};
var GanttBarClickEvent = class {
};
var GanttSelectedEvent = class {
};
var GanttTableDragDroppedEvent = class {
};
var GanttTableDragStartedEvent = class {
};
var GanttTableDragEndedEvent = class {
};
var GanttTableDragEnterPredicateContext = class {
};
var GanttVirtualScrolledIndexChangeEvent = class {
};
var GanttDate = class _GanttDate {
  constructor(date) {
    if (date) {
      if (date instanceof Date) {
        this.value = date;
      } else if (typeof date === "string" || typeof date === "number") {
        if (date.toString().length < 13) {
          this.value = fromUnixTime(+date);
        } else {
          this.value = new Date(date);
        }
      } else {
        throw new Error(`The input date type is not supported expect Date | string
                     | number | { date: number; with_time: 0 | 1}, actual ${JSON.stringify(date)}`);
      }
    } else {
      this.value = /* @__PURE__ */ new Date();
    }
  }
  getYear() {
    return this.value.getFullYear();
  }
  getMonth() {
    return this.value.getMonth();
  }
  getDay() {
    return this.value.getDay();
  }
  getTime() {
    return this.value.getTime();
  }
  getDate() {
    return this.value.getDate();
  }
  getHours() {
    return this.value.getHours();
  }
  getMinutes() {
    return this.value.getMinutes();
  }
  getSeconds() {
    return this.value.getSeconds();
  }
  getMilliseconds() {
    return this.value.getMilliseconds();
  }
  getWeek(options) {
    return getWeek(this.value, options);
  }
  getDaysInMonth() {
    return getDaysInMonth(this.value);
  }
  getDaysInQuarter() {
    return differenceInCalendarDays(this.endOfQuarter().addSeconds(1).value, this.startOfQuarter().value);
  }
  getDaysInYear() {
    return differenceInCalendarDays(this.endOfYear().addSeconds(1).value, this.startOfYear().value);
  }
  setDate(dayOfMonth) {
    return new _GanttDate(setDate(this.value, dayOfMonth));
  }
  clone() {
    return new _GanttDate(new Date(this.value));
  }
  add(amount, unit) {
    switch (unit) {
      case "second":
        return new _GanttDate(this.value).addSeconds(amount);
      case "minute":
        return new _GanttDate(this.value).addMinutes(amount);
      case "hour":
        return new _GanttDate(this.value).addHours(amount);
      case "day":
        return new _GanttDate(this.value).addDays(amount);
      case "week":
        return new _GanttDate(this.value).addWeeks(amount);
      case "month":
        return new _GanttDate(this.value).addMonths(amount);
      case "quarter":
        return new _GanttDate(this.value).addQuarters(amount);
      case "year":
        return new _GanttDate(this.value).addYears(amount);
      default:
        return new _GanttDate(this.value).addSeconds(amount);
    }
  }
  addSeconds(amount) {
    return new _GanttDate(addSeconds(this.value, amount));
  }
  addMinutes(amount) {
    return new _GanttDate(addMinutes(this.value, amount));
  }
  addHours(amount) {
    return new _GanttDate(addHours(this.value, amount));
  }
  addDays(amount) {
    return new _GanttDate(addDays(this.value, amount));
  }
  addWeeks(amount) {
    return new _GanttDate(addWeeks(this.value, amount));
  }
  addMonths(amount) {
    return new _GanttDate(addMonths(this.value, amount));
  }
  addQuarters(amount) {
    return new _GanttDate(addQuarters(this.value, amount));
  }
  addYears(amount) {
    return new _GanttDate(addYears(this.value, amount));
  }
  startOfMinute() {
    return new _GanttDate(startOfMinute(this.value));
  }
  startOfHour() {
    return new _GanttDate(startOfHour(this.value));
  }
  startOfDay() {
    return new _GanttDate(startOfDay(this.value));
  }
  startOfWeek(options) {
    return new _GanttDate(startOfWeek(this.value, options));
  }
  startOfMonth() {
    return new _GanttDate(startOfMonth(this.value));
  }
  startOfQuarter() {
    return new _GanttDate(startOfQuarter(this.value));
  }
  startOfYear() {
    return new _GanttDate(startOfYear(this.value));
  }
  endOfMinute() {
    return new _GanttDate(endOfMinute(this.value));
  }
  endOfHour() {
    return new _GanttDate(endOfHour(this.value));
  }
  endOfDay() {
    return new _GanttDate(endOfDay(this.value));
  }
  endOfWeek(options) {
    return new _GanttDate(endOfWeek(this.value, options));
  }
  endOfMonth() {
    return new _GanttDate(endOfMonth(this.value));
  }
  endOfQuarter() {
    return new _GanttDate(endOfQuarter(this.value));
  }
  endOfYear() {
    return new _GanttDate(endOfYear(this.value));
  }
  getUnixTime() {
    return getUnixTime(this.value);
  }
  format(mat, options) {
    return format(this.value, mat, options);
  }
  isWeekend() {
    return isWeekend(this.value);
  }
  isToday() {
    return isToday(this.value);
  }
};
var GanttLinkType;
(function(GanttLinkType2) {
  GanttLinkType2[GanttLinkType2["fs"] = 1] = "fs";
  GanttLinkType2[GanttLinkType2["ff"] = 2] = "ff";
  GanttLinkType2[GanttLinkType2["ss"] = 3] = "ss";
  GanttLinkType2[GanttLinkType2["sf"] = 4] = "sf";
})(GanttLinkType || (GanttLinkType = {}));
var GanttLinkLineType;
(function(GanttLinkLineType2) {
  GanttLinkLineType2["curve"] = "curve";
  GanttLinkLineType2["straight"] = "straight";
})(GanttLinkLineType || (GanttLinkLineType = {}));
var LinkColors;
(function(LinkColors2) {
  LinkColors2["default"] = "#cacaca";
  LinkColors2["blocked"] = "#FF7575";
  LinkColors2["active"] = "#6698ff";
})(LinkColors || (LinkColors = {}));
var DEFAULT_FILL_INCREMENT_WIDTH = 120;
var GanttItemType;
(function(GanttItemType2) {
  GanttItemType2["bar"] = "bar";
  GanttItemType2["range"] = "range";
  GanttItemType2["custom"] = "custom";
})(GanttItemType || (GanttItemType = {}));
var GanttItemInternal = class _GanttItemInternal {
  get refs() {
    return this.refs$.getValue();
  }
  constructor(item, level, view) {
    this.view = view;
    this.refs$ = new BehaviorSubject(null);
    this.origin = item;
    this.id = this.origin.id;
    this.links = (this.origin.links || []).map((link) => {
      if (typeof link === "string") {
        return {
          type: GanttLinkType.fs,
          link
        };
      } else {
        return link;
      }
    });
    this.color = this.origin.color;
    this.barStyle = this.origin.barStyle;
    this.linkable = this.origin.linkable === void 0 ? true : this.origin.linkable;
    this.draggable = this.origin.draggable === void 0 ? true : this.origin.draggable;
    this.itemDraggable = this.origin.itemDraggable;
    this.expandable = this.origin.expandable || (this.origin.children || []).length > 0;
    this.expanded = this.origin.expanded === void 0 ? false : this.origin.expanded;
    this.start = item.start ? new GanttDate(item.start) : null;
    this.end = item.end ? new GanttDate(item.end) : null;
    this.level = level;
    this.children = (item.children || []).map((subItem) => {
      return new _GanttItemInternal(subItem, level + 1, view);
    });
    this.type = this.origin.type || GanttItemType.bar;
    this.progress = this.origin.progress;
    this.fillDateWhenStartOrEndIsNil(item);
  }
  fillDateWhenStartOrEndIsNil(item) {
    if (this.view) {
      if (item.start && !item.end) {
        this.end = this.view.getDateByXPoint(this.view.getXPointByDate(new GanttDate(item.start)) + DEFAULT_FILL_INCREMENT_WIDTH);
      }
      if (!item.start && item.end) {
        this.start = this.view.getDateByXPoint(this.view.getXPointByDate(new GanttDate(item.end)) - DEFAULT_FILL_INCREMENT_WIDTH);
      }
    }
  }
  updateRefs(refs) {
    this.refs$.next(refs);
  }
  updateDate(start, end) {
    this.start = start;
    this.end = end;
    this.origin.start = this.start.getUnixTime();
    this.origin.end = this.end.getUnixTime();
  }
  updateLevel(level) {
    this.level = level;
  }
  addChildren(items) {
    this.origin.children = items;
    this.children = (items || []).map((subItem) => {
      return new _GanttItemInternal(subItem, this.level + 1, this.view);
    });
  }
  setExpand(expanded) {
    this.expanded = expanded;
    this.origin.expanded = expanded;
  }
  addLink(link) {
    this.links = [...this.links, link];
    this.origin.links = this.links;
  }
};
var GanttGroupInternal = class {
  constructor(group) {
    this.refs = {};
    this.id = group.id;
    this.origin = group;
    this.title = group.title;
    this.expanded = group.expanded === void 0 ? true : group.expanded;
    this.items = [];
    this.mergedItems = [[]];
    this.class = group.class || "";
  }
  setExpand(expanded) {
    this.expanded = expanded;
    this.origin.expanded = expanded;
  }
};
var GanttViewType;
(function(GanttViewType2) {
  GanttViewType2["day"] = "day";
  GanttViewType2["quarter"] = "quarter";
  GanttViewType2["month"] = "month";
  GanttViewType2["year"] = "year";
  GanttViewType2["week"] = "week";
  GanttViewType2["hour"] = "hour";
})(GanttViewType || (GanttViewType = {}));
var ganttViews = [{
  name: "日",
  value: GanttViewType.day
}, {
  name: "周",
  value: GanttViewType.week
}, {
  name: "月",
  value: GanttViewType.month
}, {
  name: "季",
  value: GanttViewType.quarter
}, {
  name: "年",
  value: GanttViewType.year
}];
var GanttBaselineItemInternal = class {
  get refs() {
    return this.refs$.getValue();
  }
  constructor(item) {
    this.refs$ = new BehaviorSubject(null);
    this.origin = item;
    this.id = this.origin.id;
    this.start = item.start ? new GanttDate(item.start) : null;
    this.end = item.end ? new GanttDate(item.end) : null;
  }
  updateRefs(refs) {
    this.refs$.next(refs);
  }
};
var defaultConfig = {
  dateFormat: {
    hour: "HH:mm",
    day: "M月d日",
    week: "第w周",
    month: "M月",
    quarter: "QQQ",
    year: "yyyy年",
    yearMonth: "yyyy年MM月",
    yearQuarter: "yyyy年QQQ"
  },
  linkOptions: {
    dependencyTypes: [GanttLinkType.fs],
    showArrow: false,
    lineType: GanttLinkLineType.curve
  }
};
var GANTT_GLOBAL_CONFIG = new InjectionToken("GANTT_GLOBAL_CONFIG");
var primaryDatePointTop = 18;
var secondaryDatePointTop = 36;
var viewOptions$6 = {
  min: new GanttDate().addYears(-1).startOfYear(),
  max: new GanttDate().addYears(1).endOfYear(),
  dateFormat: defaultConfig.dateFormat,
  datePrecisionUnit: "day",
  dragPreviewDateFormat: "MM-dd"
};
var GanttView = class {
  get start() {
    return this.start$.getValue();
  }
  get end() {
    return this.end$.getValue();
  }
  constructor(start, end, options) {
    this.showTimeline = true;
    this.options = Object.assign({}, viewOptions$6, options);
    const startDate = start.isCustom ? this.viewStartOf(start.date) : this.viewStartOf(start.date.value < this.options.start.value ? start.date : this.options.start);
    const endDate = end.isCustom ? this.viewEndOf(end.date) : this.viewEndOf(end.date.value > this.options.end.value ? end.date : this.options.end);
    this.start$ = new BehaviorSubject(startDate);
    this.end$ = new BehaviorSubject(endDate);
    this.initialize();
  }
  /**
   * deprecated, please use viewStartOf()
   * @deprecated
   */
  startOf(date) {
    return this.viewStartOf(date);
  }
  /**
   * deprecated, please use viewEndOf()
   * @deprecated
   */
  endOf(date) {
    return this.viewEndOf(date);
  }
  startOfPrecision(date) {
    switch (this.options.datePrecisionUnit) {
      case "minute":
        return date.startOfMinute();
      case "hour":
        return date.startOfHour();
      default:
        return date.startOfDay();
    }
  }
  endOfPrecision(date) {
    switch (this.options.datePrecisionUnit) {
      case "minute":
        return date.endOfMinute();
      case "hour":
        return date.endOfHour();
      default:
        return date.endOfDay();
    }
  }
  differenceByPrecisionUnit(dateLeft, dateRight) {
    switch (this.options.datePrecisionUnit) {
      case "minute":
        return differenceInMinutes(dateLeft.value, dateRight.value);
      case "hour":
        return differenceInHours(dateLeft.value, dateRight.value);
      default:
        return differenceInCalendarDays(dateLeft.value, dateRight.value);
    }
  }
  getDateIntervalWidth(start, end) {
    let result = 0;
    const days = differenceInDays(end.value, start.value);
    for (let i = 0; i < Math.abs(days); i++) {
      result += this.getDayOccupancyWidth(start.addDays(i));
    }
    result = days >= 0 ? result : -result;
    return Number(result.toFixed(3));
  }
  initialize() {
    this.primaryDatePoints = this.getPrimaryDatePoints();
    this.secondaryDatePoints = this.getSecondaryDatePoints();
    this.width = this.getWidth();
    this.cellWidth = this.getCellWidth();
    this.primaryWidth = this.getPrimaryWidth();
  }
  addStartDate() {
    const start = this.viewStartOf(this.start.add(this.options.addAmount * -1, this.options.addUnit));
    if (start.value >= this.options.min.value) {
      const origin = this.start;
      this.start$.next(start);
      this.initialize();
      return {
        start: this.start,
        end: origin
      };
    }
    return null;
  }
  addEndDate() {
    const end = this.viewEndOf(this.end.add(this.options.addAmount, this.options.addUnit));
    if (end.value <= this.options.max.value) {
      const origin = this.end;
      this.end$.next(end);
      this.initialize();
      return {
        start: origin,
        end: this.end
      };
    }
    return null;
  }
  updateDate(start, end) {
    start = this.viewStartOf(start);
    end = this.viewEndOf(end);
    if (start.value < this.start.value) {
      this.start$.next(start);
    }
    if (end.value > this.end.value) {
      this.end$.next(end);
    }
    this.initialize();
  }
  // 获取View的宽度
  getWidth() {
    return this.getCellWidth() * this.secondaryDatePoints.length;
  }
  // 获取单个网格的宽度
  getCellWidth() {
    return this.options.cellWidth;
  }
  // 获取当前时间的X坐标
  getTodayXPoint() {
    const toady = new GanttDate().startOfDay();
    if (toady.value > this.start.value && toady.value < this.end.value) {
      const x = this.getXPointByDate(toady) + this.getDayOccupancyWidth(toady) / 2;
      return x;
    } else {
      return null;
    }
  }
  // 获取指定时间的X坐标
  getXPointByDate(date) {
    return this.getDateIntervalWidth(this.start, date);
  }
  // 根据X坐标获取对应时间
  getDateByXPoint(x) {
    const indexOfSecondaryDate = Math.max(Math.floor(x / this.getCellWidth()), 0);
    const matchDate = this.secondaryDatePoints[Math.min(this.secondaryDatePoints.length - 1, indexOfSecondaryDate)];
    const dayWidth = this.getDayOccupancyWidth(matchDate?.start);
    if (dayWidth === this.getCellWidth()) {
      return matchDate?.start;
    } else {
      const day = Math.floor(x % this.getCellWidth() / dayWidth);
      return matchDate?.start.addDays(day);
    }
  }
  // 获取指定时间范围的宽度
  getDateRangeWidth(start, end) {
    return this.getDateIntervalWidth(this.startOfPrecision(start), this.endOfPrecision(end).addSeconds(1));
  }
  // 根据日期精度获取最小时间范围的宽度
  getMinRangeWidthByPrecisionUnit(date) {
    switch (this.options.datePrecisionUnit) {
      case "minute":
        return this.getDayOccupancyWidth(date) / 24 / 60;
      case "hour":
        return this.getDayOccupancyWidth(date) / 24;
      default:
        return this.getDayOccupancyWidth(date);
    }
  }
};
var viewOptions$5 = {
  start: new GanttDate().startOfQuarter().addQuarters(-1),
  end: new GanttDate().endOfQuarter().addQuarters(2),
  cellWidth: 280,
  addAmount: 1,
  addUnit: "quarter"
};
var GanttViewMonth = class extends GanttView {
  constructor(start, end, options) {
    super(start, end, Object.assign({}, viewOptions$5, options));
    this.viewType = GanttViewType.month;
  }
  viewStartOf(date) {
    return date.startOfQuarter();
  }
  viewEndOf(date) {
    return date.endOfQuarter();
  }
  getPrimaryWidth() {
    return this.getCellWidth() * 3;
  }
  getDayOccupancyWidth(date) {
    return this.cellWidth / date.getDaysInMonth();
  }
  getPrimaryDatePoints() {
    const quarters = differenceInCalendarQuarters(this.end.addSeconds(1).value, this.start.value);
    const points = [];
    for (let i = 0; i < quarters; i++) {
      const start = this.start.addQuarters(i);
      const point = new GanttDatePoint(start, start.format(this.options.dateFormat.yearQuarter), this.getCellWidth() * 3 / 2 + i * (this.getCellWidth() * 3), primaryDatePointTop);
      points.push(point);
    }
    return points;
  }
  getSecondaryDatePoints() {
    const months = eachMonthOfInterval({
      start: this.start.value,
      end: this.end.value
    });
    const points = [];
    for (let i = 0; i < months.length; i++) {
      const start = new GanttDate(months[i]);
      const point = new GanttDatePoint(start, start.format(this.options.dateFormat.month), i * this.getCellWidth() + this.getCellWidth() / 2, secondaryDatePointTop);
      points.push(point);
    }
    return points;
  }
};
var viewOptions$4 = {
  start: new GanttDate().addYears(-1).startOfYear(),
  end: new GanttDate().addYears(1).endOfYear(),
  min: new GanttDate().addYears(-2).startOfYear(),
  max: new GanttDate().addYears(2).endOfYear(),
  cellWidth: 500,
  addAmount: 1,
  addUnit: "year"
};
var GanttViewQuarter = class extends GanttView {
  constructor(start, end, options) {
    super(start, end, Object.assign({}, viewOptions$4, options));
    this.viewType = GanttViewType.quarter;
  }
  viewStartOf(date) {
    return date.startOfYear();
  }
  viewEndOf(date) {
    return date.endOfYear();
  }
  getPrimaryWidth() {
    return this.getCellWidth() * 4;
  }
  getDayOccupancyWidth(date) {
    return this.cellWidth / date.getDaysInQuarter();
  }
  getPrimaryDatePoints() {
    const years = eachYearOfInterval({
      start: this.start.value,
      end: this.end.value
    });
    const points = [];
    for (let i = 0; i < years.length; i++) {
      const start = new GanttDate(years[i]);
      const point = new GanttDatePoint(start, `${start.format(this.options.dateFormat.year)}`, this.getCellWidth() * 4 / 2 + i * (this.getCellWidth() * 4), primaryDatePointTop);
      points.push(point);
    }
    return points;
  }
  getSecondaryDatePoints() {
    const quarters = differenceInCalendarQuarters(this.end.value, this.start.value);
    const points = [];
    for (let i = 0; i <= quarters; i++) {
      const start = this.start.addQuarters(i);
      const point = new GanttDatePoint(start, start.format(this.options.dateFormat.quarter), i * this.getCellWidth() + this.getCellWidth() / 2, secondaryDatePointTop);
      points.push(point);
    }
    return points;
  }
};
var viewOptions$3 = {
  cellWidth: 35,
  start: new GanttDate().startOfYear().startOfWeek(),
  end: new GanttDate().endOfYear().endOfWeek(),
  addAmount: 1,
  addUnit: "month"
};
var GanttViewDay = class extends GanttView {
  constructor(start, end, options) {
    super(start, end, Object.assign({}, viewOptions$3, options));
    this.showWeekBackdrop = true;
    this.showTimeline = false;
    this.viewType = GanttViewType.day;
  }
  viewStartOf(date) {
    return date.startOfWeek();
  }
  viewEndOf(date) {
    return date.endOfWeek();
  }
  getPrimaryWidth() {
    return this.getCellWidth() * 7;
  }
  getDayOccupancyWidth() {
    return this.cellWidth;
  }
  getPrimaryDatePoints() {
    const weeks = eachWeekOfInterval({
      start: this.start.value,
      end: this.end.addSeconds(1).value
    });
    const points = [];
    for (let i = 0; i < weeks.length; i++) {
      const weekStart = new GanttDate(weeks[i]);
      const increaseWeek = weekStart.getDaysInMonth() - weekStart.getDate() >= 3 ? 0 : 1;
      const point = new GanttDatePoint(weekStart, weekStart.addWeeks(increaseWeek).format(this.options.dateFormat.yearMonth), this.getCellWidth() * 7 / 2 + i * (this.getCellWidth() * 7), primaryDatePointTop);
      points.push(point);
    }
    return points;
  }
  getSecondaryDatePoints() {
    const days = eachDayOfInterval({
      start: this.start.value,
      end: this.end.value
    });
    const points = [];
    for (let i = 0; i < days.length; i++) {
      const start = new GanttDate(days[i]);
      const point = new GanttDatePoint(start, start.getDate().toString(), i * this.getCellWidth() + this.getCellWidth() / 2, secondaryDatePointTop, {
        isWeekend: start.isWeekend(),
        isToday: start.isToday()
      });
      points.push(point);
    }
    return points;
  }
};
var viewOptions$2 = {
  cellWidth: 280,
  start: new GanttDate().startOfYear().startOfWeek(),
  end: new GanttDate().endOfYear().endOfWeek(),
  addAmount: 1,
  addUnit: "month"
};
var GanttViewWeek = class extends GanttView {
  constructor(start, end, options) {
    super(start, end, Object.assign({}, viewOptions$2, options));
    this.viewType = GanttViewType.week;
  }
  viewStartOf(date) {
    return date.startOfWeek();
  }
  viewEndOf(date) {
    return date.endOfWeek();
  }
  getPrimaryWidth() {
    return this.getCellWidth();
  }
  getDayOccupancyWidth() {
    return this.cellWidth / 7;
  }
  getPrimaryDatePoints() {
    const weeks = eachWeekOfInterval({
      start: this.start.value,
      end: this.end.addSeconds(1).value
    });
    const points = [];
    for (let i = 0; i < weeks.length; i++) {
      const weekStart = new GanttDate(weeks[i]);
      const increaseWeek = weekStart.getDaysInMonth() - weekStart.getDate() >= 3 ? 0 : 1;
      const point = new GanttDatePoint(weekStart, weekStart.addWeeks(increaseWeek).format(this.options.dateFormat.year), this.getCellWidth() / 2 + i * this.getCellWidth(), primaryDatePointTop);
      points.push(point);
    }
    return points;
  }
  getSecondaryDatePoints() {
    const weeks = eachWeekOfInterval({
      start: this.start.value,
      end: this.end.addSeconds(1).value
    });
    const points = [];
    for (let i = 0; i < weeks.length; i++) {
      const start = new GanttDate(weeks[i]);
      const point = new GanttDatePoint(start, `${start.format(this.options.dateFormat.week)}`, i * this.getCellWidth() + this.getCellWidth() / 2, secondaryDatePointTop);
      points.push(point);
    }
    return points;
  }
};
var viewOptions$1 = {
  cellWidth: 480,
  start: new GanttDate().addYears(-2).startOfYear(),
  end: new GanttDate().addYears(2).endOfYear(),
  addAmount: 1,
  addUnit: "year"
};
var GanttViewYear = class extends GanttView {
  constructor(start, end, options) {
    super(start, end, Object.assign({}, viewOptions$1, options));
    this.viewType = GanttViewType.year;
  }
  viewStartOf(date) {
    return date.startOfYear();
  }
  viewEndOf(date) {
    return date.endOfYear();
  }
  getPrimaryWidth() {
    return this.getCellWidth();
  }
  getDayOccupancyWidth(date) {
    return this.cellWidth / date.getDaysInYear();
  }
  getPrimaryDatePoints() {
    const years = eachYearOfInterval({
      start: this.start.value,
      end: this.end.value
    });
    const points = [];
    for (let i = 0; i < years.length; i++) {
      const start = new GanttDate(years[i]);
      const point = new GanttDatePoint(start, ``, this.getCellWidth() / 2 + i * this.getCellWidth(), primaryDatePointTop);
      points.push(point);
    }
    return points;
  }
  getSecondaryDatePoints() {
    const years = differenceInCalendarYears(this.end.value, this.start.value);
    const points = [];
    const pointTop = 27;
    for (let i = 0; i <= years; i++) {
      const start = this.start.addYears(i);
      const point = new GanttDatePoint(start, `${start.format(this.options.dateFormat.year)}`, i * this.getCellWidth() + this.getCellWidth() / 2, pointTop);
      points.push(point);
    }
    return points;
  }
};
var viewOptions = {
  cellWidth: 80,
  start: new GanttDate().startOfMonth(),
  end: new GanttDate().endOfMonth(),
  datePrecisionUnit: "minute",
  addAmount: 1,
  addUnit: "week",
  dragPreviewDateFormat: "HH:mm"
};
var GanttViewHour = class extends GanttView {
  constructor(start, end, options) {
    super(start, end, Object.assign({}, viewOptions, options));
    this.showWeekBackdrop = true;
    this.showTimeline = true;
    this.viewType = GanttViewType.hour;
  }
  viewStartOf(date) {
    return date.startOfWeek();
  }
  viewEndOf(date) {
    return date.endOfWeek();
  }
  getPrimaryWidth() {
    return this.getCellWidth() * 24;
  }
  getDayOccupancyWidth() {
    return this.cellWidth * 60;
  }
  getHourOccupancyWidth() {
    return this.getDayOccupancyWidth() / 60;
  }
  getPrimaryDatePoints() {
    const days = eachDayOfInterval({
      start: this.start.value,
      end: this.end.value
    });
    const points = [];
    for (let i = 0; i < days.length; i++) {
      const start = this.start.addDays(i);
      const point = new GanttDatePoint(start, start.format(this.options.dateFormat.day), this.getCellWidth() * 24 / 2 + i * (this.getCellWidth() * 24), primaryDatePointTop);
      points.push(point);
    }
    return points;
  }
  getSecondaryDatePoints() {
    const hours = eachHourOfInterval({
      start: this.start.value,
      end: this.end.value
    });
    const points = [];
    for (let i = 0; i < hours.length; i++) {
      const start = new GanttDate(hours[i]);
      const point = new GanttDatePoint(start, start.format(this.options.dateFormat.hour), i * this.getCellWidth() + this.getCellWidth() / 2, secondaryDatePointTop, {
        isWeekend: start.isWeekend(),
        isToday: start.isToday()
      });
      points.push(point);
    }
    return points;
  }
  getDateIntervalWidth(start, end) {
    let result = 0;
    const minutes = differenceInMinutes(end.value, start.value);
    for (let i = 0; i < minutes; i++) {
      result += this.getHourOccupancyWidth() / 60;
    }
    result = minutes >= 0 ? result : -result;
    return Number(result.toFixed(3));
  }
  getDateByXPoint(x) {
    const hourWidth = this.getHourOccupancyWidth();
    const indexOfSecondaryDate = Math.max(Math.floor(x / hourWidth), 0);
    const matchDate = this.secondaryDatePoints[Math.min(this.secondaryDatePoints.length - 1, indexOfSecondaryDate)];
    const minuteWidth = hourWidth / 60;
    const underOneHourMinutes = Math.floor(x % hourWidth / minuteWidth);
    return matchDate?.start.addMinutes(underOneHourMinutes);
  }
};
var ganttViewsMap = {
  [GanttViewType.hour]: GanttViewHour,
  [GanttViewType.day]: GanttViewDay,
  [GanttViewType.week]: GanttViewWeek,
  [GanttViewType.month]: GanttViewMonth,
  [GanttViewType.quarter]: GanttViewQuarter,
  [GanttViewType.year]: GanttViewYear
};
function registerView(type, view) {
  ganttViewsMap[type] = view;
}
function createViewFactory(type, start, end, options) {
  return new ganttViewsMap[type](start, end, options);
}
var defaultStyles = {
  lineHeight: 44,
  barHeight: 22
};
var headerHeight = 44;
var barBackground = "#6698ff";
var rangeHeight = 17;
var todayHeight = 24;
var todayWidth = 35;
var todayBorderRadius = 4;
function isNumber(value) {
  return typeof value === "number";
}
function hexToRgb(color, opacity = 1) {
  if (/^#/g.test(color)) {
    return `rgba(${parseInt(color.slice(1, 3), 16)},${parseInt(color.slice(3, 5), 16)},${parseInt(color.slice(5, 7), 16)},${opacity})`;
  } else {
    return color;
  }
}
function uniqBy(array, key) {
  const valuesMap = {};
  const result = [];
  (array || []).forEach((value) => {
    const _key = value[key];
    if (!valuesMap[_key]) {
      valuesMap[_key] = value;
      result.push(value);
    }
  });
  return result;
}
function flatten(array) {
  return array.reduce((pre, cur) => {
    return pre.concat(Array.isArray(cur) ? flatten(cur) : cur);
  }, []);
}
function recursiveItems(items) {
  const result = [];
  (items || []).forEach((item) => {
    result.push(item);
    if (item.expanded && item.children) {
      result.push(...recursiveItems(item.children));
    }
  });
  return result;
}
function getFlatItems(items) {
  const result = [];
  (items || []).forEach((item) => {
    result.push(item);
    if (item.children) {
      result.push(...getFlatItems(item.children));
    }
  });
  return result;
}
function keyBy(array, key) {
  const result = {};
  array.forEach((item) => {
    const keyValue = item[key];
    result[keyValue] = item;
  });
  return result;
}
var _GanttUpper = class _GanttUpper {
  set linkOptions(options) {
    this._linkOptions = options;
  }
  get linkOptions() {
    return Object.assign({}, defaultConfig.linkOptions, this.config.linkOptions, this._linkOptions);
  }
  set selectable(value) {
    this._selectable = coerceBooleanProperty(value);
    if (this._selectable) {
      this.selectionModel = this.initSelectionModel();
    } else {
      this.selectionModel?.clear();
    }
  }
  get selectable() {
    return this._selectable;
  }
  set multiple(value) {
    this._multiple = coerceBooleanProperty(value);
    if (this.selectable) {
      this.selectionModel = this.initSelectionModel();
    }
  }
  get multiple() {
    return this._multiple;
  }
  // public viewChange = new EventEmitter<GanttView>();
  get element() {
    return this.elementRef.nativeElement;
  }
  constructor(elementRef, cdr, ngZone, config) {
    this.elementRef = elementRef;
    this.cdr = cdr;
    this.ngZone = ngZone;
    this.config = config;
    this.originItems = [];
    this.originGroups = [];
    this.originBaselineItems = [];
    this.viewType = GanttViewType.month;
    this.showTodayLine = true;
    this.showToolbar = false;
    this.toolbarOptions = {
      viewTypes: [GanttViewType.day, GanttViewType.month, GanttViewType.year]
    };
    this.viewOptions = {};
    this.loadOnScroll = new EventEmitter();
    this.dragStarted = new EventEmitter();
    this.dragMoved = new EventEmitter();
    this.dragEnded = new EventEmitter();
    this.barClick = new EventEmitter();
    this.viewChange = new EventEmitter();
    this.expandChange = new EventEmitter();
    this.computeAllRefs = true;
    this.linkDragEnded = new EventEmitter();
    this.items = [];
    this.groups = [];
    this.baselineItems = [];
    this.baselineItemsMap = {};
    this.firstChange = true;
    this.unsubscribe$ = new Subject();
    this._selectable = false;
    this._multiple = false;
    this.ganttClass = true;
  }
  createView() {
    const viewDate = this.getViewDate();
    this.view = createViewFactory(this.viewType, viewDate.start, viewDate.end, this.viewOptions);
  }
  setupGroups() {
    const collapsedIds = this.groups.filter((group) => group.expanded === false).map((group) => group.id);
    this.groupsMap = {};
    this.groups = [];
    this.originGroups.forEach((origin) => {
      const group = new GanttGroupInternal(origin);
      group.expanded = !collapsedIds.includes(group.id);
      this.groupsMap[group.id] = group;
      this.groups.push(group);
    });
  }
  setupItems() {
    this.originItems = uniqBy(this.originItems, "id");
    this.items = [];
    if (this.groups.length > 0) {
      this.originItems.forEach((origin) => {
        const group = this.groupsMap[origin.group_id];
        if (group) {
          const item = new GanttItemInternal(origin, 0, this.view);
          group.items.push(item);
        }
      });
    } else {
      this.originItems.forEach((origin) => {
        const item = new GanttItemInternal(origin, 0, this.view);
        this.items.push(item);
      });
    }
  }
  setupBaselineItems() {
    this.originBaselineItems = uniqBy(this.originBaselineItems, "id");
    this.baselineItems = [];
    this.originBaselineItems.forEach((origin) => {
      const item = new GanttBaselineItemInternal(origin);
      this.baselineItems.push(item);
    });
    this.baselineItemsMap = keyBy(this.baselineItems, "id");
  }
  setupExpandedState() {
    this.originItems = uniqBy(this.originItems, "id");
    let items = [];
    const flatOriginItems = getFlatItems(this.originItems);
    if (this.items.length > 0) {
      items = recursiveItems(this.items);
    } else {
      items = flatten(this.groups.map((group) => recursiveItems(group.items)));
    }
    items.forEach((item) => {
      if (item.origin.expanded) {
        const newItem = flatOriginItems.find((originItem) => originItem.id === item.id);
        if (newItem) {
          if (newItem.expanded === void 0) {
            newItem.expanded = true;
          }
        }
      }
    });
  }
  getViewDate() {
    let start = this.start;
    let end = this.end;
    if (!this.start || !this.end) {
      this.originItems.forEach((item) => {
        if (item.start && !this.start) {
          start = start ? Math.min(start, item.start) : item.start;
        }
        if (item.end && !this.end) {
          end = end ? Math.max(end, item.end) : item.end;
        }
      });
    }
    return {
      start: {
        date: new GanttDate(start),
        isCustom: this.start ? true : false
      },
      end: {
        date: new GanttDate(end),
        isCustom: this.end ? true : false
      }
    };
  }
  computeRefs() {
    if (this.computeAllRefs) {
      this.groups.forEach((group) => {
        const groupItems = recursiveItems(group.items);
        this.computeItemsRefs(...groupItems);
      });
      const items = recursiveItems(this.items);
      this.computeItemsRefs(...items);
    }
  }
  initSelectionModel() {
    return new SelectionModel(this.multiple, []);
  }
  expandGroups(expanded) {
    this.groups.forEach((group) => {
      group.setExpand(expanded);
    });
    this.expandChange.next(null);
    this.cdr.detectChanges();
  }
  ngOnInit() {
    this.styles = Object.assign({}, defaultStyles, this.styles);
    this.viewOptions.dateFormat = Object.assign({}, defaultConfig.dateFormat, this.config.dateFormat, this.viewOptions.dateFormat);
    this.createView();
    this.setupGroups();
    this.setupItems();
    this.computeRefs();
    this.setupBaselineItems();
    this.computeItemsRefs(...this.baselineItems);
    this.initSelectionModel();
    this.firstChange = false;
    const onStable$ = this.ngZone.isStable ? from(Promise.resolve()) : this.ngZone.onStable.pipe(take(1));
    this.ngZone.runOutsideAngular(() => {
      onStable$.pipe(takeUntil(this.unsubscribe$)).subscribe(() => {
        this.element.style.opacity = "1";
        const disabledLoadOnScroll = this.disabledLoadOnScroll;
        this.dragContainer.dragStarted.pipe(takeUntil(this.unsubscribe$)).subscribe((event) => {
          this.disabledLoadOnScroll = true;
          this.dragStarted.emit(event);
        });
        this.dragContainer.dragMoved.pipe(takeUntil(this.unsubscribe$)).subscribe((event) => {
          this.dragMoved.emit(event);
        });
        this.dragContainer.dragEnded.pipe(takeUntil(this.unsubscribe$)).subscribe((event) => {
          this.disabledLoadOnScroll = disabledLoadOnScroll;
          this.dragEnded.emit(event);
        });
      });
    });
    this.view.start$.pipe(skip(1), takeUntil(this.unsubscribe$)).subscribe(() => {
      this.computeRefs();
    });
  }
  ngOnChanges(changes) {
    if (!this.firstChange) {
      if (changes.viewType && changes.viewType.currentValue && changes.viewType.currentValue !== changes.viewType.previousValue) {
        this.changeView(changes.viewType.currentValue);
      }
      if (changes.viewOptions) {
        this.changeView(this.viewType);
      }
      if (changes.originItems || changes.originGroups) {
        this.setupExpandedState();
        this.setupGroups();
        this.setupItems();
        this.computeRefs();
      }
      if (changes.originBaselineItems) {
        this.setupBaselineItems();
        this.computeItemsRefs(...this.baselineItems);
      }
    }
  }
  ngOnDestroy() {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }
  computeItemsRefs(...items) {
    items.forEach((item) => {
      item.updateRefs({
        width: item.start && item.end ? this.view.getDateRangeWidth(item.start, item.end) : 0,
        x: item.start ? this.view.getXPointByDate(item.start) : 0,
        y: (this.styles.lineHeight - this.styles.barHeight) / 2 - 1
      });
    });
  }
  trackBy(index, item) {
    return item.id || index;
  }
  detectChanges() {
    this.cdr.detectChanges();
  }
  // public functions
  expandGroup(group) {
    group.setExpand(!group.expanded);
    this.expandChange.emit(group);
    this.cdr.detectChanges();
  }
  expandAll() {
    this.expandGroups(true);
  }
  collapseAll() {
    this.expandGroups(false);
  }
  getGanttItem(id) {
    return this.getGanttItems([id])[0] || null;
  }
  getGanttItems(ids) {
    let items = [];
    if (this.items.length > 0) {
      items = recursiveItems(this.items);
    } else {
      items = flatten(this.groups.map((group) => recursiveItems(group.items)));
    }
    return items.filter((item) => ids.includes(item.id));
  }
  isSelected(id) {
    if (!this.selectable) {
      return false;
    }
    if (!this.selectionModel.hasValue()) {
      return false;
    }
    return this.selectionModel.isSelected(id);
  }
  changeView(type) {
    this.viewType = type;
    this.createView();
    this.setupGroups();
    this.setupItems();
    this.computeRefs();
    this.setupBaselineItems();
    this.computeItemsRefs(...this.baselineItems);
    this.viewChange.emit(this.view);
  }
  rerenderView() {
    this.changeView(this.viewType);
  }
};
_GanttUpper.ɵfac = function GanttUpper_Factory(t) {
  return new (t || _GanttUpper)(ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(NgZone), ɵɵdirectiveInject(GANTT_GLOBAL_CONFIG));
};
_GanttUpper.ɵdir = ɵɵdefineDirective({
  type: _GanttUpper,
  contentQueries: function GanttUpper_ContentQueries(rf, ctx, dirIndex) {
    if (rf & 1) {
      ɵɵcontentQuery(dirIndex, _c0, 7);
      ɵɵcontentQuery(dirIndex, _c1, 7);
      ɵɵcontentQuery(dirIndex, _c2, 7);
      ɵɵcontentQuery(dirIndex, _c3, 7);
      ɵɵcontentQuery(dirIndex, _c4, 7);
      ɵɵcontentQuery(dirIndex, _c5, 7);
      ɵɵcontentQuery(dirIndex, _c6, 7);
    }
    if (rf & 2) {
      let _t;
      ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.barTemplate = _t.first);
      ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.rangeTemplate = _t.first);
      ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.itemTemplate = _t.first);
      ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.baselineTemplate = _t.first);
      ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.groupTemplate = _t.first);
      ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.groupHeaderTemplate = _t.first);
      ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.toolbarTemplate = _t.first);
    }
  },
  hostVars: 2,
  hostBindings: function GanttUpper_HostBindings(rf, ctx) {
    if (rf & 2) {
      ɵɵclassProp("gantt", ctx.ganttClass);
    }
  },
  inputs: {
    originItems: [InputFlags.None, "items", "originItems"],
    originGroups: [InputFlags.None, "groups", "originGroups"],
    originBaselineItems: [InputFlags.None, "baselineItems", "originBaselineItems"],
    viewType: "viewType",
    start: "start",
    end: "end",
    showTodayLine: "showTodayLine",
    draggable: "draggable",
    styles: "styles",
    showToolbar: "showToolbar",
    toolbarOptions: "toolbarOptions",
    viewOptions: "viewOptions",
    linkOptions: "linkOptions",
    disabledLoadOnScroll: "disabledLoadOnScroll",
    selectable: "selectable",
    multiple: "multiple"
  },
  outputs: {
    loadOnScroll: "loadOnScroll",
    dragStarted: "dragStarted",
    dragMoved: "dragMoved",
    dragEnded: "dragEnded",
    barClick: "barClick",
    viewChange: "viewChange",
    expandChange: "expandChange"
  },
  features: [ɵɵNgOnChangesFeature]
});
var GanttUpper = _GanttUpper;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GanttUpper, [{
    type: Directive
  }], () => [{
    type: ElementRef
  }, {
    type: ChangeDetectorRef
  }, {
    type: NgZone
  }, {
    type: void 0,
    decorators: [{
      type: Inject,
      args: [GANTT_GLOBAL_CONFIG]
    }]
  }], {
    originItems: [{
      type: Input,
      args: ["items"]
    }],
    originGroups: [{
      type: Input,
      args: ["groups"]
    }],
    originBaselineItems: [{
      type: Input,
      args: ["baselineItems"]
    }],
    viewType: [{
      type: Input
    }],
    start: [{
      type: Input
    }],
    end: [{
      type: Input
    }],
    showTodayLine: [{
      type: Input
    }],
    draggable: [{
      type: Input
    }],
    styles: [{
      type: Input
    }],
    showToolbar: [{
      type: Input
    }],
    toolbarOptions: [{
      type: Input
    }],
    viewOptions: [{
      type: Input
    }],
    linkOptions: [{
      type: Input
    }],
    disabledLoadOnScroll: [{
      type: Input
    }],
    selectable: [{
      type: Input
    }],
    multiple: [{
      type: Input
    }],
    loadOnScroll: [{
      type: Output
    }],
    dragStarted: [{
      type: Output
    }],
    dragMoved: [{
      type: Output
    }],
    dragEnded: [{
      type: Output
    }],
    barClick: [{
      type: Output
    }],
    viewChange: [{
      type: Output
    }],
    expandChange: [{
      type: Output
    }],
    barTemplate: [{
      type: ContentChild,
      args: ["bar", {
        static: true
      }]
    }],
    rangeTemplate: [{
      type: ContentChild,
      args: ["range", {
        static: true
      }]
    }],
    itemTemplate: [{
      type: ContentChild,
      args: ["item", {
        static: true
      }]
    }],
    baselineTemplate: [{
      type: ContentChild,
      args: ["baseline", {
        static: true
      }]
    }],
    groupTemplate: [{
      type: ContentChild,
      args: ["group", {
        static: true
      }]
    }],
    groupHeaderTemplate: [{
      type: ContentChild,
      args: ["groupHeader", {
        static: true
      }]
    }],
    toolbarTemplate: [{
      type: ContentChild,
      args: ["toolbar", {
        static: true
      }]
    }],
    ganttClass: [{
      type: HostBinding,
      args: ["class.gantt"]
    }]
  });
})();
var GANTT_UPPER_TOKEN = new InjectionToken("GANTT_UPPER_TOKEN");
function getDependencyType(path, dependencyTypes) {
  if (dependencyTypes.includes(GanttLinkType.ss) && path.from.pos === InBarPosition.start && path.to.pos === InBarPosition.start) {
    return GanttLinkType.ss;
  }
  if (dependencyTypes.includes(GanttLinkType.ff) && path.from.pos === InBarPosition.finish && path.to.pos === InBarPosition.finish) {
    return GanttLinkType.ff;
  }
  if (dependencyTypes.includes(GanttLinkType.sf) && path.from.pos === InBarPosition.start && path.to.pos === InBarPosition.finish) {
    return GanttLinkType.sf;
  }
  return GanttLinkType.fs;
}
var InBarPosition;
(function(InBarPosition2) {
  InBarPosition2["start"] = "start";
  InBarPosition2["finish"] = "finish";
})(InBarPosition || (InBarPosition = {}));
var _GanttDragContainer = class _GanttDragContainer {
  constructor(ganttUpper) {
    this.ganttUpper = ganttUpper;
    this.dragStarted = new EventEmitter();
    this.dragMoved = new EventEmitter();
    this.dragEnded = new EventEmitter();
    this.linkDragStarted = new EventEmitter();
    this.linkDragEntered = new EventEmitter();
    this.linkDragEnded = new EventEmitter();
    this.linkDragPath = {
      from: null,
      to: null
    };
  }
  emitLinkDragStarted(from2) {
    this.linkDraggingId = from2.item.id;
    this.linkDragPath.from = from2;
    this.linkDragStarted.emit({
      source: from2.item.origin,
      target: null
    });
  }
  emitLinkDragEntered(to) {
    this.linkDragPath.to = to;
    this.linkDragEntered.emit({
      source: this.linkDragPath.from.item.origin,
      target: to.item.origin
    });
  }
  emitLinkDragLeaved() {
    this.linkDragPath.to = null;
  }
  emitLinkDragEnded(to) {
    if (to) {
      this.linkDragPath.to = to;
      const dependencyType = getDependencyType(this.linkDragPath, this.ganttUpper.linkOptions?.dependencyTypes);
      this.linkDragPath.from.item.addLink({
        link: this.linkDragPath.to.item.id,
        type: dependencyType
      });
      this.linkDragEnded.emit({
        source: this.linkDragPath.from.item.origin,
        target: this.linkDragPath.to.item.origin,
        type: dependencyType
      });
    }
    this.linkDraggingId = null;
    this.linkDragPath = {
      from: null,
      to: null
    };
  }
};
_GanttDragContainer.ɵfac = function GanttDragContainer_Factory(t) {
  return new (t || _GanttDragContainer)(ɵɵinject(GANTT_UPPER_TOKEN));
};
_GanttDragContainer.ɵprov = ɵɵdefineInjectable({
  token: _GanttDragContainer,
  factory: _GanttDragContainer.ɵfac
});
var GanttDragContainer = _GanttDragContainer;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GanttDragContainer, [{
    type: Injectable
  }], () => [{
    type: GanttUpper,
    decorators: [{
      type: Inject,
      args: [GANTT_UPPER_TOKEN]
    }]
  }], null);
})();
var SCROLL_PROXIMITY_THRESHOLD2 = 0.05;
function getHorizontalScrollDirection2(clientRect, pointerX) {
  const {
    left,
    right,
    width
  } = clientRect;
  const xThreshold = width * SCROLL_PROXIMITY_THRESHOLD2;
  if (pointerX >= left - xThreshold && pointerX <= left + xThreshold) {
    return 1;
  } else if (pointerX >= right - xThreshold && pointerX <= right + xThreshold) {
    return 2;
  }
  return 0;
}
function isPointerNearClientRect(rect, threshold, pointerX, pointerY) {
  const {
    top,
    right,
    bottom,
    left,
    width,
    height
  } = rect;
  const xThreshold = width * threshold;
  const yThreshold = height * threshold;
  return pointerY > top - yThreshold && pointerY < bottom + yThreshold && pointerX > left - xThreshold && pointerX < right + xThreshold;
}
function getAutoScrollSpeedRates(clientRect, pointerX, horizontalScrollDirection) {
  let autoScrollSpeedRates = 4;
  const speedLevels = 4;
  const {
    left,
    right,
    width
  } = clientRect;
  const xThreshold = width * SCROLL_PROXIMITY_THRESHOLD2;
  if (horizontalScrollDirection === 1) {
    autoScrollSpeedRates = Math.ceil((xThreshold - (pointerX > left ? pointerX - left : 0)) / (xThreshold / speedLevels));
  }
  if (horizontalScrollDirection === 2) {
    autoScrollSpeedRates = Math.ceil((xThreshold - (right > pointerX ? right - pointerX : 0)) / (xThreshold / speedLevels));
  }
  return autoScrollSpeedRates;
}
var supportsPassiveEvents;
function supportsPassiveEventListeners() {
  if (supportsPassiveEvents == null && typeof window !== "undefined") {
    try {
      window.addEventListener("test", null, Object.defineProperty({}, "passive", {
        get: () => supportsPassiveEvents = true
      }));
    } finally {
      supportsPassiveEvents = supportsPassiveEvents || false;
    }
  }
  return supportsPassiveEvents;
}
function normalizePassiveListenerOptions2(options) {
  return supportsPassiveEventListeners() ? options : !!options.capture;
}
var passiveListenerOptions = normalizePassiveListenerOptions2({
  passive: true
});
var scrollThreshold = 50;
var ScrollDirection;
(function(ScrollDirection2) {
  ScrollDirection2[ScrollDirection2["NONE"] = 0] = "NONE";
  ScrollDirection2[ScrollDirection2["LEFT"] = 1] = "LEFT";
  ScrollDirection2[ScrollDirection2["RIGHT"] = 2] = "RIGHT";
})(ScrollDirection || (ScrollDirection = {}));
var _GanttDomService = class _GanttDomService {
  constructor(ngZone, platformId) {
    this.ngZone = ngZone;
    this.platformId = platformId;
    this.unsubscribe$ = new Subject();
  }
  monitorScrollChange() {
    const scrollObservers = [fromEvent(this.mainContainer, "scroll", passiveListenerOptions), fromEvent(this.sideContainer, "scroll", passiveListenerOptions)];
    this.mainFooter && scrollObservers.push(fromEvent(this.mainFooter, "scroll", passiveListenerOptions));
    this.mainScrollbar && scrollObservers.push(fromEvent(this.mainScrollbar, "scroll", passiveListenerOptions));
    this.ngZone.runOutsideAngular(() => merge(...scrollObservers).pipe(takeUntil(this.unsubscribe$)).subscribe((event) => {
      this.syncScroll(event);
    }));
  }
  syncScroll(event) {
    const target = event.currentTarget;
    const classList = target.classList;
    if (!classList.contains("gantt-side-container")) {
      this.mainContainer.scrollLeft = target.scrollLeft;
      this.calendarHeader.scrollLeft = target.scrollLeft;
      this.calendarOverlay.scrollLeft = target.scrollLeft;
      this.mainScrollbar && (this.mainScrollbar.scrollLeft = target.scrollLeft);
      this.mainFooter && (this.mainFooter.scrollLeft = target.scrollLeft);
      if (classList.contains("gantt-main-container")) {
        this.sideContainer.scrollTop = target.scrollTop;
        this.mainContainer.scrollTop = target.scrollTop;
      }
    } else {
      this.sideContainer.scrollTop = target.scrollTop;
      this.mainContainer.scrollTop = target.scrollTop;
    }
  }
  disableBrowserWheelEvent() {
    const container = this.mainContainer;
    this.ngZone.runOutsideAngular(() => fromEvent(container, "wheel").pipe(takeUntil(this.unsubscribe$)).subscribe((event) => {
      const delta = event.deltaX;
      if (!delta) {
        return;
      }
      if (container.scrollLeft + container.offsetWidth === container.scrollWidth && delta > 0 || container.scrollLeft === 0 && delta < 0) {
        event.preventDefault();
      }
    }));
  }
  initialize(root) {
    this.root = root.nativeElement;
    this.side = this.root.getElementsByClassName("gantt-side")[0];
    this.container = this.root.getElementsByClassName("gantt-container")[0];
    this.sideContainer = this.root.getElementsByClassName("gantt-side-container")[0];
    this.mainContainer = this.root.getElementsByClassName("gantt-main-container")[0];
    this.mainScrollbar = this.root.getElementsByClassName("gantt-main-scrollbar")[0];
    this.mainFooter = this.root.getElementsByClassName("gantt-container-footer")[0];
    this.verticalScrollContainer = this.root.getElementsByClassName("gantt-scroll-container")[0];
    const mainItems = this.mainContainer.getElementsByClassName("gantt-main-items")[0];
    const mainGroups = this.mainContainer.getElementsByClassName("gantt-main-groups")[0];
    this.mainItems = mainItems || mainGroups;
    this.calendarHeader = this.root.getElementsByClassName("gantt-calendar-header")[0];
    this.calendarOverlay = this.root.getElementsByClassName("gantt-calendar-grid")[0];
    this.monitorScrollChange();
    this.disableBrowserWheelEvent();
  }
  /**
   * @returns An observable that will emit outside the Angular zone. Note, consumers should re-enter the Angular zone
   * to run the change detection if needed.
   */
  getViewerScroll(options) {
    const scrollObservers = [fromEvent(this.mainContainer, "scroll", options)];
    this.mainFooter && scrollObservers.push(fromEvent(this.mainFooter, "scroll", options));
    this.mainScrollbar && scrollObservers.push(fromEvent(this.mainScrollbar, "scroll", options));
    return new Observable((subscriber) => this.ngZone.runOutsideAngular(() => merge(...scrollObservers).pipe(map(() => this.mainContainer.scrollLeft), pairwise(), map(([previous, current]) => {
      const event = {
        target: this.mainContainer,
        direction: ScrollDirection.NONE
      };
      if (current - previous < 0) {
        if (this.mainContainer.scrollLeft < scrollThreshold && this.mainContainer.scrollLeft > 0) {
          event.direction = ScrollDirection.LEFT;
        }
      }
      if (current - previous > 0) {
        if (this.mainContainer.scrollWidth - this.mainContainer.clientWidth - this.mainContainer.scrollLeft < scrollThreshold) {
          event.direction = ScrollDirection.RIGHT;
        }
      }
      return event;
    })).subscribe(subscriber)));
  }
  getResize() {
    return isPlatformServer(this.platformId) ? EMPTY : fromEvent(window, "resize").pipe(auditTime(150));
  }
  scrollMainContainer(left) {
    if (isNumber(left)) {
      const scrollLeft = left - this.mainContainer.clientWidth / 2;
      this.mainContainer.scrollLeft = scrollLeft > scrollThreshold ? scrollLeft : 0;
      this.calendarHeader.scrollLeft = this.mainContainer.scrollLeft;
      this.calendarOverlay.scrollLeft = this.mainContainer.scrollLeft;
      this.mainScrollbar && (this.mainScrollbar.scrollLeft = this.mainContainer.scrollLeft);
      this.mainFooter && (this.mainFooter.scrollLeft = this.mainContainer.scrollLeft);
    }
  }
  ngOnDestroy() {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }
};
_GanttDomService.ɵfac = function GanttDomService_Factory(t) {
  return new (t || _GanttDomService)(ɵɵinject(NgZone), ɵɵinject(PLATFORM_ID));
};
_GanttDomService.ɵprov = ɵɵdefineInjectable({
  token: _GanttDomService,
  factory: _GanttDomService.ɵfac
});
var GanttDomService = _GanttDomService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GanttDomService, [{
    type: Injectable
  }], () => [{
    type: NgZone
  }, {
    type: void 0,
    decorators: [{
      type: Inject,
      args: [PLATFORM_ID]
    }]
  }], null);
})();
var DROP_PROXIMITY_THRESHOLD2 = 0.05;
var dragMinWidth = 10;
var autoScrollBaseStep = 2;
var activeClass = "gantt-bar-active";
var dropActiveClass = "gantt-bar-drop-active";
var singleDropActiveClass = "gantt-bar-single-drop-active";
function createSvgElement(qualifiedName, className) {
  const element = document.createElementNS("http://www.w3.org/2000/svg", qualifiedName);
  element.classList.add(className);
  return element;
}
var _GanttBarDrag = class _GanttBarDrag {
  get dragDisabled() {
    return !this.item.draggable || !this.ganttUpper.draggable;
  }
  get linkDragDisabled() {
    return !this.item.linkable || !this.ganttUpper.linkable;
  }
  get barHandleDragMoveAndScrollDistance() {
    return this.barHandleDragMoveDistance + this.dragScrollDistance;
  }
  get autoScrollStep() {
    return Math.pow(autoScrollBaseStep, this.autoScrollSpeedRates);
  }
  constructor(dragDrop, dom, dragContainer, _ngZone) {
    this.dragDrop = dragDrop;
    this.dom = dom;
    this.dragContainer = dragContainer;
    this._ngZone = _ngZone;
    this.dragRefs = [];
    this.destroy$ = new Subject();
    this.stopScrollTimers$ = new Subject();
    this.barDragMoveDistance = 0;
    this.barHandleDragMoveDistance = 0;
    this.dragScrolling = false;
    this.dragScrollDistance = 0;
    this._horizontalScrollDirection = 0;
    this.autoScrollSpeedRates = 1;
    this.startScrollInterval = () => {
      this.stopScrolling();
      interval(0, animationFrameScheduler).pipe(takeUntil(this.stopScrollTimers$)).subscribe(() => {
        const node = this.dom.mainContainer;
        const scrollStep = this.autoScrollStep;
        if (this._horizontalScrollDirection === 1) {
          node.scrollBy(-scrollStep, 0);
        } else if (this._horizontalScrollDirection === 2) {
          node.scrollBy(scrollStep, 0);
        }
      });
    };
  }
  createDragRef(element) {
    const dragRef = this.dragDrop.createDrag(element);
    return dragRef;
  }
  createDragScrollEvent(dragRef) {
    return fromEvent(this.dom.mainContainer, "scroll", passiveListenerOptions).pipe(takeUntil(dragRef.ended));
  }
  createMouseEvents() {
    const dropClass = this.ganttUpper.config.linkOptions?.dependencyTypes?.length === 1 && this.ganttUpper.config.linkOptions?.dependencyTypes[0] === GanttLinkType.fs ? singleDropActiveClass : dropActiveClass;
    fromEvent(this.barElement, "mouseenter", passiveListenerOptions).pipe(takeUntil(this.destroy$)).subscribe(() => {
      if (this.dragContainer.linkDraggingId && this.dragContainer.linkDraggingId !== this.item.id) {
        if (this.item.linkable) {
          this.barElement.classList.add(dropClass);
          this.dragContainer.emitLinkDragEntered({
            item: this.item,
            element: this.barElement
          });
        }
      } else {
        this.barElement.classList.add(activeClass);
      }
    });
    fromEvent(this.barElement, "mouseleave", passiveListenerOptions).pipe(takeUntil(this.destroy$)).subscribe(() => {
      if (!this.dragContainer.linkDraggingId) {
        this.barElement.classList.remove(activeClass);
      } else {
        this.dragContainer.emitLinkDragLeaved();
      }
      this.barElement.classList.remove(dropClass);
    });
  }
  createBarDrag() {
    const dragRef = this.createDragRef(this.barElement);
    dragRef.lockAxis = "x";
    dragRef.withBoundaryElement(this.dom.mainItems);
    dragRef.started.subscribe(() => {
      this.setDraggingStyles();
      this.containerScrollLeft = this.dom.mainContainer.scrollLeft;
      this.createDragScrollEvent(dragRef).subscribe(() => {
        if (dragRef.isDragging()) {
          const dragScrollDistance = this.dom.mainContainer.scrollLeft - this.containerScrollLeft;
          this.dragScrollDistance = dragScrollDistance;
          dragRef["_boundaryRect"] = this.dom.mainItems.getBoundingClientRect();
          this.barDragMove();
        }
      });
      this.dragContainer.dragStarted.emit({
        item: this.item.origin
      });
    });
    dragRef.moved.subscribe((event) => {
      this.startScrollingIfNecessary(event.pointerPosition.x, event.pointerPosition.y);
      this.barDragMoveDistance = event.distance.x;
      if (!this.dragScrolling) {
        this.barDragMove();
      }
    });
    dragRef.ended.subscribe((event) => {
      this.clearDraggingStyles();
      this.closeDragBackdrop();
      event.source.reset();
      this.stopScrolling();
      this.dragScrolling = false;
      this.dragScrollDistance = 0;
      this.barDragMoveDistance = 0;
      this.item.updateRefs({
        width: this.ganttUpper.view.getDateRangeWidth(this.item.start, this.item.end),
        x: this.ganttUpper.view.getXPointByDate(this.item.start),
        y: (this.ganttUpper.styles.lineHeight - this.ganttUpper.styles.barHeight) / 2 - 1
      });
      this.dragContainer.dragEnded.emit({
        item: this.item.origin
      });
    });
    this.barDragRef = dragRef;
    return dragRef;
  }
  createBarHandleDrags() {
    const dragRefs = [];
    const handles = this.barElement.querySelectorAll(".drag-handles .handle");
    handles.forEach((handle, index) => {
      const isBefore = index === 0;
      const dragRef = this.createDragRef(handle);
      dragRef.lockAxis = "x";
      dragRef.withBoundaryElement(this.dom.mainItems);
      dragRef.started.subscribe(() => {
        this.setDraggingStyles();
        this.containerScrollLeft = this.dom.mainContainer.scrollLeft;
        this.createDragScrollEvent(dragRef).subscribe(() => {
          if (dragRef.isDragging()) {
            const dragScrollDistance = this.dom.mainContainer.scrollLeft - this.containerScrollLeft;
            this.dragScrollDistance = dragScrollDistance;
            dragRef["_boundaryRect"] = this.dom.mainItems.getBoundingClientRect();
            if (this.dragScrolling && this.isStartGreaterThanEndWhenBarHandleDragMove(isBefore)) {
              this.stopScrolling();
              this.dragScrolling = false;
            }
            if (isBefore) {
              this.barBeforeHandleDragMove();
            } else {
              this.barAfterHandleDragMove();
            }
          }
        });
        this.dragContainer.dragStarted.emit({
          item: this.item.origin
        });
      });
      dragRef.moved.subscribe((event) => {
        if (this.barHandleDragMoveRecordDiffs && this.barHandleDragMoveRecordDiffs > 0) {
          this.startScrollingIfNecessary(event.pointerPosition.x, event.pointerPosition.y);
        }
        this.barHandleDragMoveDistance = event.distance.x;
        if (!this.dragScrolling) {
          if (isBefore) {
            this.barBeforeHandleDragMove();
          } else {
            this.barAfterHandleDragMove();
          }
        }
      });
      dragRef.ended.subscribe((event) => {
        this.clearDraggingStyles();
        this.closeDragBackdrop();
        event.source.reset();
        this.stopScrolling();
        this.dragScrolling = false;
        this.dragScrollDistance = 0;
        this.barHandleDragMoveDistance = 0;
        this.item.updateRefs({
          width: this.ganttUpper.view.getDateRangeWidth(this.item.start, this.item.end),
          x: this.ganttUpper.view.getXPointByDate(this.item.start),
          y: (this.ganttUpper.styles.lineHeight - this.ganttUpper.styles.barHeight) / 2 - 1
        });
        this.dragContainer.dragEnded.emit({
          item: this.item.origin
        });
      });
      dragRefs.push(dragRef);
    });
    return dragRefs;
  }
  createLinkHandleDrags() {
    const dragRefs = [];
    const handles = this.barElement.querySelectorAll(".link-handles .handle");
    handles.forEach((handle, index) => {
      const isBegin = index === 0;
      const dragRef = this.dragDrop.createDrag(handle);
      dragRef.withBoundaryElement(this.dom.root);
      dragRef.beforeStarted.subscribe(() => {
        handle.style.pointerEvents = "none";
        if (this.barDragRef) {
          this.barDragRef.disabled = true;
        }
        this.createLinkDraggingLine();
        this.dragContainer.emitLinkDragStarted({
          element: this.barElement,
          item: this.item,
          pos: isBegin ? InBarPosition.start : InBarPosition.finish
        });
      });
      dragRef.moved.subscribe(() => {
        const positions = this.calcLinkLinePositions(handle, isBegin);
        this.linkDraggingLine.setAttribute("x1", positions.x1.toString());
        this.linkDraggingLine.setAttribute("y1", positions.y1.toString());
        this.linkDraggingLine.setAttribute("x2", positions.x2.toString());
        this.linkDraggingLine.setAttribute("y2", positions.y2.toString());
      });
      dragRef.ended.subscribe((event) => {
        handle.style.pointerEvents = "";
        if (this.barDragRef) {
          this.barDragRef.disabled = false;
        }
        if (this.dragContainer.linkDragPath.to) {
          const placePointX = event.source.getRootElement().getBoundingClientRect().x - this.dragContainer.linkDragPath.to.element.getBoundingClientRect().x;
          this.dragContainer.emitLinkDragEnded(__spreadProps(__spreadValues({}, this.dragContainer.linkDragPath.to), {
            pos: placePointX < this.dragContainer.linkDragPath.to.item.refs.width / 2 ? InBarPosition.start : InBarPosition.finish
          }));
        } else {
          this.dragContainer.emitLinkDragEnded();
        }
        event.source.reset();
        this.barElement.classList.remove(activeClass);
        this.destroyLinkDraggingLine();
      });
      dragRefs.push(dragRef);
    });
    return dragRefs;
  }
  openDragBackdrop(dragElement, start, end) {
    const dragBackdropElement = this.dom.root.querySelector(".gantt-drag-backdrop");
    const dragMaskElement = this.dom.root.querySelector(".gantt-drag-mask");
    const rootRect = this.dom.root.getBoundingClientRect();
    const dragRect = dragElement.getBoundingClientRect();
    let left = dragRect.left - rootRect.left - (this.dom.side.clientWidth + 1);
    if (this.dragScrolling) {
      if (this._horizontalScrollDirection === 1) {
        left += this.autoScrollStep;
      } else if (this._horizontalScrollDirection === 2) {
        left -= this.autoScrollStep;
      }
    }
    const width = dragRect.right - dragRect.left;
    dragMaskElement.style.left = left + "px";
    dragMaskElement.style.width = width + "px";
    dragMaskElement.style.display = "block";
    dragBackdropElement.style.display = "block";
    dragMaskElement.querySelector(".start").innerHTML = start.format(this.ganttUpper.view.options.dragPreviewDateFormat);
    dragMaskElement.querySelector(".end").innerHTML = end.format(this.ganttUpper.view.options.dragPreviewDateFormat);
  }
  closeDragBackdrop() {
    const dragBackdropElement = this.dom.root.querySelector(".gantt-drag-backdrop");
    const dragMaskElement = this.dom.root.querySelector(".gantt-drag-mask");
    dragMaskElement.style.display = "none";
    dragBackdropElement.style.display = "none";
  }
  setDraggingStyles() {
    this.barElement.classList.add("gantt-bar-draggable-drag");
  }
  clearDraggingStyles() {
    this.barElement.classList.remove("gantt-bar-draggable-drag");
  }
  barDragMove() {
    const currentX = this.item.refs.x + this.barDragMoveDistance + this.dragScrollDistance;
    const currentDate = this.ganttUpper.view.getDateByXPoint(currentX);
    const currentStartX = this.ganttUpper.view.getXPointByDate(currentDate);
    const diffs = this.ganttUpper.view.differenceByPrecisionUnit(this.item.end, this.item.start);
    let start = currentDate;
    let end = currentDate.add(diffs, this.ganttUpper.view?.options?.datePrecisionUnit);
    if (this.ganttUpper.view.viewType === GanttViewType.day) {
      const dayWidth = this.ganttUpper.view.getDayOccupancyWidth(currentDate);
      if (currentX > currentStartX + dayWidth / 2) {
        start = start.addDays(1);
        end = end.addDays(1);
      }
    }
    if (this.dragScrolling) {
      const left = currentX - this.barDragMoveDistance;
      this.barElement.style.left = left + "px";
    }
    this.openDragBackdrop(this.barElement, this.ganttUpper.view.getDateByXPoint(currentX), this.ganttUpper.view.getDateByXPoint(currentX + this.item.refs.width));
    if (!this.isStartOrEndInsideView(start, end)) {
      return;
    }
    this.updateItemDate(start, end);
    this.dragContainer.dragMoved.emit({
      item: this.item.origin
    });
  }
  barBeforeHandleDragMove() {
    const {
      x,
      start,
      minRangeWidthWidth
    } = this.startOfBarHandle();
    const width = this.item.refs.width + this.barHandleDragMoveAndScrollDistance * -1;
    const diffs = this.ganttUpper.view.differenceByPrecisionUnit(this.item.end, start);
    if (width > dragMinWidth && diffs > 0) {
      this.barElement.style.width = width + "px";
      this.barElement.style.left = x + "px";
      this.openDragBackdrop(this.barElement, start, this.item.end);
      if (!this.isStartOrEndInsideView(start, this.item.end)) {
        return;
      }
      this.updateItemDate(start, this.item.end);
    } else {
      if (this.barHandleDragMoveRecordDiffs > 0 && diffs <= 0) {
        this.barElement.style.width = minRangeWidthWidth + "px";
        const x2 = this.ganttUpper.view.getXPointByDate(this.item.end);
        this.barElement.style.left = x2 + "px";
      }
      this.openDragBackdrop(this.barElement, this.item.end, this.item.end);
      this.updateItemDate(this.item.end, this.item.end);
    }
    this.barHandleDragMoveRecordDiffs = diffs;
    this.dragContainer.dragMoved.emit({
      item: this.item.origin
    });
  }
  barAfterHandleDragMove() {
    const {
      width,
      end
    } = this.endOfBarHandle();
    const diffs = this.ganttUpper.view.differenceByPrecisionUnit(end, this.item.start);
    if (width > dragMinWidth && diffs > 0) {
      this.barElement.style.width = width + "px";
      this.openDragBackdrop(this.barElement, this.item.start, end);
      if (!this.isStartOrEndInsideView(this.item.start, end)) {
        return;
      }
      this.updateItemDate(this.item.start, end);
    } else {
      if (this.barHandleDragMoveRecordDiffs > 0 && diffs <= 0) {
        const minRangeWidth = this.ganttUpper.view.getMinRangeWidthByPrecisionUnit(this.item.start);
        this.barElement.style.width = minRangeWidth + "px";
      }
      this.openDragBackdrop(this.barElement, this.item.start, this.item.start);
      this.updateItemDate(this.item.start, this.item.start);
    }
    this.barHandleDragMoveRecordDiffs = diffs;
    this.dragContainer.dragMoved.emit({
      item: this.item.origin
    });
  }
  calcLinkLinePositions(target, isBefore) {
    const rootRect = this.dom.root.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const layerRect = target.parentElement.parentElement.getBoundingClientRect();
    return {
      x1: layerRect.left + (isBefore ? 0 : layerRect.width) - rootRect.left,
      y1: layerRect.top + layerRect.height / 2 - rootRect.top,
      x2: targetRect.left - rootRect.left + targetRect.width / 2,
      y2: targetRect.top - rootRect.top + targetRect.height / 2
    };
  }
  createLinkDraggingLine() {
    if (!this.linkDraggingLine) {
      const svgElement = createSvgElement("svg", "gantt-link-drag-container");
      const linElement = createSvgElement("line", "link-dragging-line");
      linElement.style.pointerEvents = "none";
      svgElement.appendChild(linElement);
      this.dom.root.appendChild(svgElement);
      this.linkDraggingLine = linElement;
    }
  }
  destroyLinkDraggingLine() {
    if (this.linkDraggingLine) {
      this.linkDraggingLine.parentElement.remove();
      this.linkDraggingLine = null;
    }
  }
  startScrollingIfNecessary(pointerX, pointerY) {
    const clientRect = this.dom.mainContainer.getBoundingClientRect();
    const scrollLeft = this.dom.mainContainer.scrollLeft;
    if (isPointerNearClientRect(clientRect, DROP_PROXIMITY_THRESHOLD2, pointerX, pointerY)) {
      const horizontalScrollDirection = getHorizontalScrollDirection2(clientRect, pointerX);
      if (horizontalScrollDirection === 1 && scrollLeft > 0 || horizontalScrollDirection === 2 && scrollLeft < this.ganttUpper.view.width - clientRect.width) {
        this._horizontalScrollDirection = horizontalScrollDirection;
        this.autoScrollSpeedRates = getAutoScrollSpeedRates(clientRect, pointerX, horizontalScrollDirection);
        this.dragScrolling = true;
        this._ngZone.runOutsideAngular(this.startScrollInterval);
      } else {
        this.dragScrolling = false;
        this.stopScrolling();
      }
    }
  }
  // Conditions to stop auto-scroll: when the start is greater than the end and the bar appears in the view
  isStartGreaterThanEndWhenBarHandleDragMove(isBefore) {
    let isStartGreaterThanEnd;
    let isBarAppearsInView;
    const scrollLeft = this.dom.mainContainer.scrollLeft;
    const clientWidth = this.dom.mainContainer.clientWidth;
    const xThreshold = clientWidth * DROP_PROXIMITY_THRESHOLD2;
    if (isBefore) {
      const {
        start,
        minRangeWidthWidth
      } = this.startOfBarHandle();
      const xPointerByEndDate = this.ganttUpper.view.getXPointByDate(this.item.end);
      isStartGreaterThanEnd = start.value > this.item.end.value;
      isBarAppearsInView = xPointerByEndDate + minRangeWidthWidth + xThreshold <= scrollLeft + clientWidth;
    } else {
      const {
        end
      } = this.endOfBarHandle();
      const xPointerByStartDate = this.ganttUpper.view.getXPointByDate(this.item.start);
      isStartGreaterThanEnd = end.value < this.item.start.value;
      isBarAppearsInView = scrollLeft + xThreshold <= xPointerByStartDate;
    }
    return isStartGreaterThanEnd && isBarAppearsInView ? true : false;
  }
  // Some data information about dragging start until it is equal to or greater than end
  startOfBarHandle() {
    const x = this.item.refs.x + this.barHandleDragMoveAndScrollDistance;
    return {
      x,
      start: this.ganttUpper.view.getDateByXPoint(x),
      minRangeWidthWidth: this.ganttUpper.view.getMinRangeWidthByPrecisionUnit(this.item.end)
    };
  }
  // Some data information about dragging end of bar handle
  endOfBarHandle() {
    const width = this.item.refs.width + this.barHandleDragMoveAndScrollDistance;
    return {
      width,
      end: this.ganttUpper.view.getDateByXPoint(this.item.refs.x + width)
    };
  }
  stopScrolling() {
    this.stopScrollTimers$.next();
  }
  isStartOrEndInsideView(start, end) {
    const itemStart = start.getUnixTime();
    const itemEnd = end.getUnixTime();
    const viewStart = this.ganttUpper.view.start.getUnixTime();
    const viewEnd = this.ganttUpper.view.end.getUnixTime();
    if (itemStart < viewStart || itemEnd > viewEnd) {
      return false;
    } else {
      return true;
    }
  }
  updateItemDate(start, end) {
    this.item.updateDate(this.ganttUpper.view.startOfPrecision(start), this.ganttUpper.view.endOfPrecision(end));
  }
  createDrags(elementRef, item, ganttUpper) {
    this.item = item;
    this.barElement = elementRef.nativeElement;
    this.ganttUpper = ganttUpper;
    if (this.dragDisabled && this.linkDragDisabled) {
      return;
    } else {
      this.createMouseEvents();
      if (!this.dragDisabled) {
        const dragRef = this.createBarDrag();
        const dragHandlesRefs = this.createBarHandleDrags();
        this.dragRefs.push(dragRef, ...dragHandlesRefs);
      }
      if (!this.linkDragDisabled) {
        const linkDragRefs = this.createLinkHandleDrags();
        this.dragRefs.push(...linkDragRefs);
      }
    }
  }
  updateItem(item) {
    this.item = item;
  }
  ngOnDestroy() {
    this.closeDragBackdrop();
    this.dragRefs.forEach((dragRef) => dragRef.dispose());
    this.destroy$.next();
    this.destroy$.complete();
    this.stopScrolling();
    this.stopScrollTimers$.complete();
  }
};
_GanttBarDrag.ɵfac = function GanttBarDrag_Factory(t) {
  return new (t || _GanttBarDrag)(ɵɵinject(DragDrop), ɵɵinject(GanttDomService), ɵɵinject(GanttDragContainer), ɵɵinject(NgZone));
};
_GanttBarDrag.ɵprov = ɵɵdefineInjectable({
  token: _GanttBarDrag,
  factory: _GanttBarDrag.ɵfac
});
var GanttBarDrag = _GanttBarDrag;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GanttBarDrag, [{
    type: Injectable
  }], () => [{
    type: DragDrop
  }, {
    type: GanttDomService
  }, {
    type: GanttDragContainer
  }, {
    type: NgZone
  }], null);
})();
var _GanttItemUpper = class _GanttItemUpper {
  constructor(elementRef, ganttUpper) {
    this.elementRef = elementRef;
    this.ganttUpper = ganttUpper;
    this.firstChange = true;
    this.unsubscribe$ = new Subject();
    this.refsUnsubscribe$ = new Subject();
  }
  ngOnInit() {
    this.firstChange = false;
    this.item.refs$.pipe(takeUntil(this.refsUnsubscribe$)).subscribe(() => {
      this.setPositions();
    });
  }
  ngOnChanges(changes) {
    if (!this.firstChange) {
      this.itemChange(changes.item.currentValue);
    }
  }
  itemChange(item) {
    this.refsUnsubscribe$.next();
    this.refsUnsubscribe$.complete();
    this.item = item;
    this.item.refs$.pipe(takeUntil(this.refsUnsubscribe$)).subscribe(() => {
      this.setPositions();
    });
  }
  setPositions() {
    const itemElement = this.elementRef.nativeElement;
    itemElement.style.left = this.item.refs?.x + "px";
    itemElement.style.top = this.item.refs?.y + "px";
    itemElement.style.width = this.item.refs?.width + "px";
    if (this.item.type === GanttItemType.bar) {
      itemElement.style.height = this.ganttUpper.styles.barHeight + "px";
    } else if (this.item.type === GanttItemType.range) {
      itemElement.style.height = rangeHeight + "px";
    }
  }
  ngOnDestroy() {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
    this.refsUnsubscribe$.next();
    this.refsUnsubscribe$.complete();
  }
};
_GanttItemUpper.ɵfac = function GanttItemUpper_Factory(t) {
  return new (t || _GanttItemUpper)(ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(GANTT_UPPER_TOKEN));
};
_GanttItemUpper.ɵdir = ɵɵdefineDirective({
  type: _GanttItemUpper,
  inputs: {
    template: "template",
    item: "item"
  },
  features: [ɵɵNgOnChangesFeature]
});
var GanttItemUpper = _GanttItemUpper;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GanttItemUpper, [{
    type: Directive
  }], () => [{
    type: ElementRef
  }, {
    type: GanttUpper,
    decorators: [{
      type: Inject,
      args: [GANTT_UPPER_TOKEN]
    }]
  }], {
    template: [{
      type: Input
    }],
    item: [{
      type: Input
    }]
  });
})();
function linearGradient(sideOrCorner, color, stop) {
  return `linear-gradient(${sideOrCorner},${color} 0%,${stop} 40%)`;
}
var _NgxGanttBarComponent = class _NgxGanttBarComponent extends GanttItemUpper {
  constructor(dragContainer, drag, elementRef, ganttUpper, ngZone) {
    super(elementRef, ganttUpper);
    this.dragContainer = dragContainer;
    this.drag = drag;
    this.ganttUpper = ganttUpper;
    this.ngZone = ngZone;
    this.barClick = new EventEmitter();
    this.ganttItemClass = true;
  }
  ngOnInit() {
    super.ngOnInit();
    this.dragContainer.dragStarted.pipe(takeUntil(this.unsubscribe$)).subscribe(() => {
      this.elementRef.nativeElement.style.pointerEvents = "none";
    });
    this.dragContainer.dragEnded.pipe(takeUntil(this.unsubscribe$)).subscribe(() => {
      this.elementRef.nativeElement.style.pointerEvents = "";
      this.setContentBackground();
    });
  }
  ngOnChanges(changes) {
    super.ngOnChanges(changes);
    if (!this.firstChange) {
      this.drag.updateItem(this.item);
      if (changes.item.currentValue.refs?.width !== changes.item.previousValue.refs?.width || changes.item.currentValue.color !== changes.item.previousValue.color || changes.item.currentValue.start?.value !== changes.item.previousValue.start?.value || changes.item.currentValue.end?.value !== changes.item.previousValue.end?.value) {
        this.setContentBackground();
      }
    }
  }
  ngAfterViewInit() {
    const onStable$ = this.ngZone.isStable ? from(Promise.resolve()) : this.ngZone.onStable.pipe(take(1));
    this.ngZone.runOutsideAngular(() => {
      onStable$.pipe(takeUntil(this.unsubscribe$)).subscribe(() => {
        this.drag.createDrags(this.elementRef, this.item, this.ganttUpper);
      });
    });
    this.setContentBackground();
    this.handles.changes.pipe(startWith(this.handles), switchMap(() => (
      // Note: we need to explicitly subscribe outside of the Angular zone since `addEventListener`
      // is called when the `fromEvent` is subscribed.
      new Observable((subscriber) => this.ngZone.runOutsideAngular(() => merge(...this.handles.toArray().map((handle) => fromEvent(handle.nativeElement, "mousedown"))).subscribe(subscriber)))
    )), takeUntil(this.unsubscribe$)).subscribe((event) => {
      event.stopPropagation();
    });
  }
  onBarClick(event) {
    this.barClick.emit({
      event,
      item: this.item.origin
    });
  }
  setContentBackground() {
    if (this.item.refs?.width) {
      const contentElement = this.contentElementRef.nativeElement;
      const color = this.item.color || barBackground;
      const style = this.item.barStyle || {};
      const barElement = this.elementRef.nativeElement;
      if (this.item.origin.start && this.item.origin.end) {
        style.background = color;
        style.borderRadius = "";
      }
      if (this.item.origin.start && !this.item.origin.end) {
        style.background = linearGradient("to left", hexToRgb(color, 0.55), hexToRgb(color, 1));
        const borderRadius = "4px 12.5px 12.5px 4px";
        style.borderRadius = borderRadius;
        barElement.style.borderRadius = borderRadius;
      }
      if (!this.item.origin.start && this.item.origin.end) {
        style.background = linearGradient("to right", hexToRgb(color, 0.55), hexToRgb(color, 1));
        const borderRadius = "12.5px 4px 4px 12.5px";
        style.borderRadius = borderRadius;
        barElement.style.borderRadius = borderRadius;
      }
      if (this.item.progress >= 0) {
        const contentProgressElement = contentElement.querySelector(".gantt-bar-content-progress");
        style.background = hexToRgb(color, 0.3);
        style.borderRadius = "";
        contentProgressElement.style.background = color;
      }
      for (const key in style) {
        if (style.hasOwnProperty(key)) {
          contentElement.style[key] = style[key];
        }
      }
    }
  }
  stopPropagation(event) {
    event.stopPropagation();
  }
};
_NgxGanttBarComponent.ɵfac = function NgxGanttBarComponent_Factory(t) {
  return new (t || _NgxGanttBarComponent)(ɵɵdirectiveInject(GanttDragContainer), ɵɵdirectiveInject(GanttBarDrag), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(GANTT_UPPER_TOKEN), ɵɵdirectiveInject(NgZone));
};
_NgxGanttBarComponent.ɵcmp = ɵɵdefineComponent({
  type: _NgxGanttBarComponent,
  selectors: [["ngx-gantt-bar"], ["gantt-bar"]],
  viewQuery: function NgxGanttBarComponent_Query(rf, ctx) {
    if (rf & 1) {
      ɵɵviewQuery(_c7, 5);
      ɵɵviewQuery(_c8, 5);
    }
    if (rf & 2) {
      let _t;
      ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.contentElementRef = _t.first);
      ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.handles = _t);
    }
  },
  hostVars: 2,
  hostBindings: function NgxGanttBarComponent_HostBindings(rf, ctx) {
    if (rf & 2) {
      ɵɵclassProp("gantt-bar", ctx.ganttItemClass);
    }
  },
  outputs: {
    barClick: "barClick"
  },
  standalone: true,
  features: [ɵɵProvidersFeature([GanttBarDrag]), ɵɵInheritDefinitionFeature, ɵɵNgOnChangesFeature, ɵɵStandaloneFeature],
  decls: 9,
  vars: 8,
  consts: [[1, "gantt-bar-layer"], [1, "drag-handles"], [4, "ngIf"], ["class", "link-handles", 4, "ngIf"], [1, "gantt-bar-border"], [1, "gantt-bar-content", 3, "click"], ["content", ""], ["class", "gantt-bar-content-progress", 3, "width", 4, "ngIf"], [3, "ngTemplateOutlet", "ngTemplateOutletContext"], [1, "handle"], ["handle", ""], [1, "link-handles"], [1, "point"], [1, "gantt-bar-content-progress"]],
  template: function NgxGanttBarComponent_Template(rf, ctx) {
    if (rf & 1) {
      ɵɵelementStart(0, "div", 0)(1, "div", 1);
      ɵɵtemplate(2, NgxGanttBarComponent_ng_container_2_Template, 5, 0, "ng-container", 2);
      ɵɵelementEnd();
      ɵɵtemplate(3, NgxGanttBarComponent_div_3_Template, 5, 0, "div", 3);
      ɵɵelementEnd();
      ɵɵelement(4, "div", 4);
      ɵɵelementStart(5, "div", 5, 6);
      ɵɵlistener("click", function NgxGanttBarComponent_Template_div_click_5_listener($event) {
        return ctx.onBarClick($event);
      });
      ɵɵtemplate(7, NgxGanttBarComponent_div_7_Template, 1, 2, "div", 7)(8, NgxGanttBarComponent_ng_template_8_Template, 0, 0, "ng-template", 8);
      ɵɵelementEnd();
    }
    if (rf & 2) {
      ɵɵadvance(2);
      ɵɵproperty("ngIf", ctx.item.draggable && ctx.ganttUpper.draggable);
      ɵɵadvance();
      ɵɵproperty("ngIf", ctx.item.linkable && ctx.ganttUpper.linkable);
      ɵɵadvance(4);
      ɵɵproperty("ngIf", ctx.item.progress >= 0);
      ɵɵadvance();
      ɵɵproperty("ngTemplateOutlet", ctx.template)("ngTemplateOutletContext", ɵɵpureFunction2(5, _c9, ctx.item.origin, ctx.item.refs));
    }
  },
  dependencies: [NgIf, NgTemplateOutlet],
  encapsulation: 2
});
var NgxGanttBarComponent = _NgxGanttBarComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgxGanttBarComponent, [{
    type: Component,
    args: [{
      selector: "ngx-gantt-bar,gantt-bar",
      providers: [GanttBarDrag],
      standalone: true,
      imports: [NgIf, NgTemplateOutlet],
      template: '<div class="gantt-bar-layer">\n  <div class="drag-handles">\n    <ng-container *ngIf="item.draggable && ganttUpper.draggable">\n      <span class="handle" #handle></span>\n      <span class="handle" #handle></span>\n    </ng-container>\n  </div>\n  <div *ngIf="item.linkable && ganttUpper.linkable" class="link-handles">\n    <span class="handle"><span class="point"></span></span>\n    <span class="handle"> <span class="point"></span></span>\n  </div>\n</div>\n<div class="gantt-bar-border"></div>\n<div #content class="gantt-bar-content" (click)="onBarClick($event)">\n  <div class="gantt-bar-content-progress" *ngIf="item.progress >= 0" [style.width.%]="item.progress * 100"></div>\n  <ng-template [ngTemplateOutlet]="template" [ngTemplateOutletContext]="{ item: item.origin, refs: item.refs }"> </ng-template>\n</div>\n'
    }]
  }], () => [{
    type: GanttDragContainer
  }, {
    type: GanttBarDrag
  }, {
    type: ElementRef
  }, {
    type: GanttUpper,
    decorators: [{
      type: Inject,
      args: [GANTT_UPPER_TOKEN]
    }]
  }, {
    type: NgZone
  }], {
    barClick: [{
      type: Output
    }],
    contentElementRef: [{
      type: ViewChild,
      args: ["content"]
    }],
    ganttItemClass: [{
      type: HostBinding,
      args: ["class.gantt-bar"]
    }],
    handles: [{
      type: ViewChildren,
      args: ["handle"]
    }]
  });
})();
var _NgxGanttBaselineComponent = class _NgxGanttBaselineComponent {
  constructor(elementRef, ganttUpper) {
    this.elementRef = elementRef;
    this.ganttUpper = ganttUpper;
    this.unsubscribe$ = new Subject();
    this.ganttBaselineClass = true;
  }
  ngOnInit() {
    this.baselineItem.refs$.pipe(takeUntil(this.unsubscribe$)).subscribe(() => {
      this.setPositions();
    });
  }
  setPositions() {
    const itemElement = this.elementRef.nativeElement;
    itemElement.style.left = this.baselineItem.refs.x + "px";
    itemElement.style.bottom = "2px";
    itemElement.style.width = this.baselineItem.refs.width + "px";
  }
};
_NgxGanttBaselineComponent.ɵfac = function NgxGanttBaselineComponent_Factory(t) {
  return new (t || _NgxGanttBaselineComponent)(ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(GANTT_UPPER_TOKEN));
};
_NgxGanttBaselineComponent.ɵcmp = ɵɵdefineComponent({
  type: _NgxGanttBaselineComponent,
  selectors: [["ngx-gantt-baseline"], ["gantt-baseline"]],
  hostVars: 2,
  hostBindings: function NgxGanttBaselineComponent_HostBindings(rf, ctx) {
    if (rf & 2) {
      ɵɵclassProp("gantt-baseline", ctx.ganttBaselineClass);
    }
  },
  inputs: {
    baselineItem: "baselineItem",
    template: "template"
  },
  standalone: true,
  features: [ɵɵStandaloneFeature],
  decls: 1,
  vars: 1,
  consts: [["class", "baseline-content", 4, "ngIf"], [1, "baseline-content"], ["content", ""], [3, "ngTemplateOutlet", "ngTemplateOutletContext"]],
  template: function NgxGanttBaselineComponent_Template(rf, ctx) {
    if (rf & 1) {
      ɵɵtemplate(0, NgxGanttBaselineComponent_div_0_Template, 3, 5, "div", 0);
    }
    if (rf & 2) {
      ɵɵproperty("ngIf", ctx.baselineItem);
    }
  },
  dependencies: [NgIf, NgTemplateOutlet],
  encapsulation: 2
});
var NgxGanttBaselineComponent = _NgxGanttBaselineComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgxGanttBaselineComponent, [{
    type: Component,
    args: [{
      selector: "ngx-gantt-baseline,gantt-baseline",
      standalone: true,
      imports: [NgIf, NgTemplateOutlet],
      template: '<div #content *ngIf="baselineItem" class="baseline-content">\n  <ng-template\n    [ngTemplateOutlet]="template"\n    [ngTemplateOutletContext]="{ item: baselineItem.origin, refs: baselineItem.refs }"\n  ></ng-template>\n</div>\n'
    }]
  }], () => [{
    type: ElementRef
  }, {
    type: GanttUpper,
    decorators: [{
      type: Inject,
      args: [GANTT_UPPER_TOKEN]
    }]
  }], {
    baselineItem: [{
      type: Input
    }],
    template: [{
      type: Input
    }],
    ganttBaselineClass: [{
      type: HostBinding,
      args: ["class.gantt-baseline"]
    }]
  });
})();
var mainHeight = 5e3;
var _GanttCalendarGridComponent = class _GanttCalendarGridComponent {
  get view() {
    return this.ganttUpper.view;
  }
  constructor(ganttUpper, ngZone, elementRef) {
    this.ganttUpper = ganttUpper;
    this.ngZone = ngZone;
    this.elementRef = elementRef;
    this.unsubscribe$ = new Subject();
    this.headerHeight = headerHeight;
    this.mainHeight = mainHeight;
    this.todayBorderRadius = todayBorderRadius;
    this.viewTypes = GanttViewType;
    this.className = `gantt-calendar gantt-calendar-grid`;
  }
  setTodayPoint() {
    const x = this.view.getTodayXPoint();
    const todayEle = this.elementRef.nativeElement.getElementsByClassName("gantt-calendar-today-overlay")[0];
    const line = this.elementRef.nativeElement.getElementsByClassName("today-line")[0];
    if (isNumber(x)) {
      if (line) {
        line.style.left = `${x}px`;
        line.style.top = `0px`;
        line.style.bottom = `${-mainHeight}px`;
      }
    } else {
      todayEle.style.display = "none";
    }
  }
  ngOnInit() {
    this.ngZone.onStable.pipe(take(1)).subscribe(() => {
      merge(this.ganttUpper.viewChange, this.ganttUpper.view.start$).pipe(takeUntil(this.unsubscribe$)).subscribe(() => {
        this.setTodayPoint();
      });
    });
  }
  trackBy(point, index) {
    return point.text || index;
  }
  ngOnDestroy() {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }
};
_GanttCalendarGridComponent.ɵfac = function GanttCalendarGridComponent_Factory(t) {
  return new (t || _GanttCalendarGridComponent)(ɵɵdirectiveInject(GANTT_UPPER_TOKEN), ɵɵdirectiveInject(NgZone), ɵɵdirectiveInject(ElementRef));
};
_GanttCalendarGridComponent.ɵcmp = ɵɵdefineComponent({
  type: _GanttCalendarGridComponent,
  selectors: [["gantt-calendar-grid"]],
  hostVars: 2,
  hostBindings: function GanttCalendarGridComponent_HostBindings(rf, ctx) {
    if (rf & 2) {
      ɵɵclassMap(ctx.className);
    }
  },
  standalone: true,
  features: [ɵɵStandaloneFeature],
  decls: 7,
  vars: 8,
  consts: [[1, "gantt-calendar-today-overlay"], ["class", "today-line", 4, "ngIf"], [1, "gantt-calendar-grid-main"], [4, "ngIf"], ["class", "primary-line", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "today-line"], ["class", "secondary-line", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "secondary-line"], [1, "primary-line"]],
  template: function GanttCalendarGridComponent_Template(rf, ctx) {
    if (rf & 1) {
      ɵɵelementStart(0, "div", 0);
      ɵɵtemplate(1, GanttCalendarGridComponent_span_1_Template, 1, 0, "span", 1);
      ɵɵelementEnd();
      ɵɵnamespaceSVG();
      ɵɵelementStart(2, "svg", 2)(3, "g");
      ɵɵtemplate(4, GanttCalendarGridComponent__svg_g_4_Template, 2, 2, "g", 3);
      ɵɵelementStart(5, "g");
      ɵɵtemplate(6, GanttCalendarGridComponent__svg_line_6_Template, 1, 4, "line", 4);
      ɵɵelementEnd()()();
    }
    if (rf & 2) {
      ɵɵstyleProp("width", ctx.view.width, "px");
      ɵɵadvance();
      ɵɵproperty("ngIf", ctx.ganttUpper.showTodayLine);
      ɵɵadvance();
      ɵɵattribute("width", ctx.view.width)("height", ctx.headerHeight - 1);
      ɵɵadvance(2);
      ɵɵproperty("ngIf", ctx.view.showTimeline);
      ɵɵadvance(2);
      ɵɵproperty("ngForOf", ctx.view.primaryDatePoints)("ngForTrackBy", ctx.trackBy);
    }
  },
  dependencies: [NgIf, NgForOf],
  encapsulation: 2
});
var GanttCalendarGridComponent = _GanttCalendarGridComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GanttCalendarGridComponent, [{
    type: Component,
    args: [{
      selector: "gantt-calendar-grid",
      standalone: true,
      imports: [NgIf, NgForOf],
      template: '<div class="gantt-calendar-today-overlay" [style.width.px]="view.width">\n  <span class="today-line" *ngIf="ganttUpper.showTodayLine"> </span>\n</div>\n\n<svg class="gantt-calendar-grid-main" [attr.width]="view.width" [attr.height]="headerHeight - 1">\n  <g>\n    <g *ngIf="view.showTimeline">\n      <line\n        *ngFor="let point of view.secondaryDatePoints; let i = index; trackBy: trackBy"\n        [attr.x1]="(i + 1) * view.cellWidth"\n        [attr.x2]="(i + 1) * view.cellWidth"\n        [attr.y1]="0"\n        [attr.y2]="mainHeight"\n        class="secondary-line"\n      ></line>\n    </g>\n    <g>\n      <line\n        *ngFor="let point of view.primaryDatePoints; let i = index; trackBy: trackBy"\n        [attr.x1]="(i + 1) * view.primaryWidth"\n        [attr.x2]="(i + 1) * view.primaryWidth"\n        [attr.y1]="0"\n        [attr.y2]="mainHeight"\n        class="primary-line"\n      ></line>\n    </g>\n  </g>\n</svg>\n'
    }]
  }], () => [{
    type: GanttUpper,
    decorators: [{
      type: Inject,
      args: [GANTT_UPPER_TOKEN]
    }]
  }, {
    type: NgZone
  }, {
    type: ElementRef
  }], {
    className: [{
      type: HostBinding,
      args: ["class"]
    }]
  });
})();
var _GanttCalendarHeaderComponent = class _GanttCalendarHeaderComponent {
  get view() {
    return this.ganttUpper.view;
  }
  constructor(ganttUpper, ngZone, elementRef) {
    this.ganttUpper = ganttUpper;
    this.ngZone = ngZone;
    this.elementRef = elementRef;
    this.unsubscribe$ = new Subject();
    this.headerHeight = headerHeight;
    this.viewTypes = GanttViewType;
    this.className = `gantt-calendar gantt-calendar-header`;
  }
  ngOnInit() {
    this.ngZone.onStable.pipe(take(1)).subscribe(() => {
      merge(this.ganttUpper.viewChange, this.ganttUpper.view.start$).pipe(takeUntil(this.unsubscribe$)).subscribe(() => {
        if (this.ganttUpper.viewType === GanttViewType.day)
          this.setTodayPoint();
      });
    });
  }
  setTodayPoint() {
    const x = this.view.getTodayXPoint();
    const today = new GanttDate().getDate();
    const todayEle = this.elementRef.nativeElement.getElementsByClassName("gantt-calendar-today-overlay")[0];
    const rect = this.elementRef.nativeElement.getElementsByClassName("today-rect")[0];
    if (isNumber(x)) {
      if (rect) {
        rect.style.left = `${x - todayWidth / 2}px`;
        rect.style.top = `${headerHeight - todayHeight}px`;
        rect.innerHTML = today.toString();
      }
    } else {
      todayEle.style.display = "none";
    }
  }
  trackBy(point, index) {
    return point.text || index;
  }
};
_GanttCalendarHeaderComponent.ɵfac = function GanttCalendarHeaderComponent_Factory(t) {
  return new (t || _GanttCalendarHeaderComponent)(ɵɵdirectiveInject(GANTT_UPPER_TOKEN), ɵɵdirectiveInject(NgZone), ɵɵdirectiveInject(ElementRef));
};
_GanttCalendarHeaderComponent.ɵcmp = ɵɵdefineComponent({
  type: _GanttCalendarHeaderComponent,
  selectors: [["gantt-calendar-header"]],
  hostVars: 2,
  hostBindings: function GanttCalendarHeaderComponent_HostBindings(rf, ctx) {
    if (rf & 2) {
      ɵɵclassMap(ctx.className);
    }
  },
  standalone: true,
  features: [ɵɵStandaloneFeature],
  decls: 10,
  vars: 15,
  consts: [[1, "gantt-calendar-today-overlay"], [1, "today-rect", 3, "hidden"], ["class", "primary-text", 3, "ngStyle", "today", "weekend", 4, "ngFor", "ngForOf", "ngForTrackBy"], [4, "ngFor", "ngForOf", "ngForTrackBy"], ["class", "primary-line", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "header-line"], [1, "primary-text", 3, "ngStyle"], [1, "secondary-text", 3, "ngStyle"], [1, "primary-line"]],
  template: function GanttCalendarHeaderComponent_Template(rf, ctx) {
    if (rf & 1) {
      ɵɵelementStart(0, "div", 0);
      ɵɵelement(1, "span", 1);
      ɵɵelementEnd();
      ɵɵnamespaceSVG();
      ɵɵelementStart(2, "svg")(3, "g");
      ɵɵtemplate(4, GanttCalendarHeaderComponent__svg_text_4_Template, 2, 8, "text", 2)(5, GanttCalendarHeaderComponent__svg_ng_container_5_Template, 3, 8, "ng-container", 3);
      ɵɵelementStart(6, "g");
      ɵɵtemplate(7, GanttCalendarHeaderComponent__svg_line_7_Template, 1, 4, "line", 4);
      ɵɵelementEnd();
      ɵɵelementStart(8, "g");
      ɵɵelement(9, "line", 5);
      ɵɵelementEnd()()();
    }
    if (rf & 2) {
      ɵɵstyleProp("width", ctx.view.width, "px");
      ɵɵadvance();
      ɵɵproperty("hidden", ctx.ganttUpper.viewType !== ctx.viewTypes.day);
      ɵɵadvance();
      ɵɵattribute("width", ctx.view.width)("height", ctx.headerHeight);
      ɵɵadvance(2);
      ɵɵproperty("ngForOf", ctx.view.primaryDatePoints)("ngForTrackBy", ctx.trackBy);
      ɵɵadvance();
      ɵɵproperty("ngForOf", ctx.view.secondaryDatePoints)("ngForTrackBy", ctx.trackBy);
      ɵɵadvance(2);
      ɵɵproperty("ngForOf", ctx.view.primaryDatePoints)("ngForTrackBy", ctx.trackBy);
      ɵɵadvance(2);
      ɵɵattribute("x1", 0)("x2", ctx.view.width)("y1", ctx.headerHeight)("y2", ctx.headerHeight);
    }
  },
  dependencies: [NgForOf, NgStyle],
  encapsulation: 2
});
var GanttCalendarHeaderComponent = _GanttCalendarHeaderComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GanttCalendarHeaderComponent, [{
    type: Component,
    args: [{
      selector: "gantt-calendar-header",
      standalone: true,
      imports: [NgForOf, NgStyle],
      template: '<div class="gantt-calendar-today-overlay" [style.width.px]="view.width">\n  <span class="today-rect" [hidden]="ganttUpper.viewType !== viewTypes.day"> </span>\n</div>\n<svg [attr.width]="view.width" [attr.height]="headerHeight">\n  <g>\n    <text\n      class="primary-text"\n      [ngStyle]="point.style"\n      [class.today]="point.additions?.isToday"\n      [class.weekend]="point.additions?.isWeekend"\n      *ngFor="let point of view.primaryDatePoints; trackBy: trackBy"\n      [attr.x]="point.x"\n      [attr.y]="point.y"\n    >\n      {{ point.text }}\n    </text>\n    <ng-container *ngFor="let point of view.secondaryDatePoints; trackBy: trackBy">\n      <text\n        class="secondary-text"\n        [ngStyle]="point.style"\n        [class.today]="point.additions?.isToday"\n        [class.weekend]="point.additions?.isWeekend"\n        [attr.x]="point.x"\n        [attr.y]="point.y"\n      >\n        {{ point.text }}\n      </text>\n    </ng-container>\n\n    <g>\n      <line\n        *ngFor="let point of view.primaryDatePoints; let i = index; trackBy: trackBy"\n        [attr.x1]="(i + 1) * view.primaryWidth"\n        [attr.x2]="(i + 1) * view.primaryWidth"\n        [attr.y1]="0"\n        [attr.y2]="headerHeight"\n        class="primary-line"\n      ></line>\n    </g>\n\n    <g>\n      <line [attr.x1]="0" [attr.x2]="view.width" [attr.y1]="headerHeight" [attr.y2]="headerHeight" class="header-line"></line>\n    </g>\n  </g>\n</svg>\n'
    }]
  }], () => [{
    type: GanttUpper,
    decorators: [{
      type: Inject,
      args: [GANTT_UPPER_TOKEN]
    }]
  }, {
    type: NgZone
  }, {
    type: ElementRef
  }], {
    className: [{
      type: HostBinding,
      args: ["class"]
    }]
  });
})();
var _GanttDragBackdropComponent = class _GanttDragBackdropComponent {
};
_GanttDragBackdropComponent.ɵfac = function GanttDragBackdropComponent_Factory(t) {
  return new (t || _GanttDragBackdropComponent)();
};
_GanttDragBackdropComponent.ɵcmp = ɵɵdefineComponent({
  type: _GanttDragBackdropComponent,
  selectors: [["gantt-drag-backdrop"]],
  hostAttrs: [1, "gantt-drag-backdrop"],
  standalone: true,
  features: [ɵɵStandaloneFeature],
  decls: 4,
  vars: 0,
  consts: [[1, "gantt-drag-mask"], [1, "date-range"], [1, "start"], [1, "end"]],
  template: function GanttDragBackdropComponent_Template(rf, ctx) {
    if (rf & 1) {
      ɵɵelementStart(0, "div", 0)(1, "div", 1);
      ɵɵelement(2, "span", 2)(3, "span", 3);
      ɵɵelementEnd()();
    }
  },
  encapsulation: 2
});
var GanttDragBackdropComponent = _GanttDragBackdropComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GanttDragBackdropComponent, [{
    type: Component,
    args: [{
      selector: "gantt-drag-backdrop",
      host: {
        class: "gantt-drag-backdrop"
      },
      standalone: true,
      template: '<div class="gantt-drag-mask">\n  <div class="date-range">\n    <span class="start"></span>\n    <span class="end"></span>\n  </div>\n</div>\n'
    }]
  }], null, null);
})();
var angleRight = `<svg xmlns="http://www.w3.org/2000/svg" fit=""  preserveAspectRatio="xMidYMid meet" focusable="false"><g id="amnavigation/angle-right" stroke-width="1" fill-rule="evenodd"><path d="M7.978 11.498l-.005.005L2.3 5.831 3.13 5l4.848 4.848L12.826 5l.83.831-5.673 5.672-.005-.005z"   transform="rotate(-90 7.978 8.252)"></path></g></svg>`;
var angleDown = `<svg xmlns="http://www.w3.org/2000/svg" fit=""  preserveAspectRatio="xMidYMid meet" focusable="false"><g id="aknavigation/angle-down" stroke-width="1" fill-rule="evenodd"><path d="M7.978 11.997l-.005.006L2.3 6.33l.83-.831 4.848 4.848L12.826 5.5l.83.83-5.673 5.673-.005-.006z" ></path></g></svg>`;
var plusSquare = `<svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fit=""   preserveAspectRatio="xMidYMid meet" focusable="false"><g id="kxaction/plus-square" stroke-width="1" fill-rule="evenodd"><path d="M2 0h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2zm0 1.2a.8.8 0 0 0-.8.8v12a.8.8 0 0 0 .8.8h12a.8.8 0 0 0 .8-.8V2a.8.8 0 0 0-.8-.8H2zm5.45 6.2V4.75h1.2V7.4h2.65v1.2H8.65v2.65h-1.2V8.6H4.8V7.4h2.65z"></path></g></svg>`;
var minusSquare = `<svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fit="" preserveAspectRatio="xMidYMid meet" focusable="false"><g id="jnaction/minus-square" stroke-width="1" fill-rule="evenodd"><path d="M2 0h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2zm0 1.2a.8.8 0 0 0-.8.8v12a.8.8 0 0 0 .8.8h12a.8.8 0 0 0 .8-.8V2a.8.8 0 0 0-.8-.8H2zm2.8 6.2h6.5v1.2H4.8V7.4z"></path></g></svg>`;
var loadingIcon = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"  viewBox="0 0 50 50" style="enable-background:new 0 0 50 50" xml:space="preserve">
<path fill="#aaa" d="M25.251,6.461c-10.318,0-18.683,8.365-18.683,18.683h4.068c0-8.071,6.543-14.615,14.615-14.615V6.461z" transform="rotate(275.098 25 25)">
    <animateTransform attributeType="xml" attributeName="transform" type="rotate" from="0 25 25" to="360 25 25" dur="0.6s" repeatCount="indefinite"></animateTransform>
</path>
</svg>`;
var emptyIcon = `<svg
width="148px"
height="134px"
viewBox="0 0 148 134"
version="1.1"
xmlns="http://www.w3.org/2000/svg"
xmlns:xlink="http://www.w3.org/1999/xlink"
>
<defs>
  <filter x="0.0%" y="0.0%" width="100.0%" height="100.0%" filterUnits="objectBoundingBox" id="filter-1">
    <feGaussianBlur stdDeviation="0" in="SourceGraphic"></feGaussianBlur>
  </filter>
</defs>
<g id="148x134" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
  <g id="编组-6" transform="translate(1.000000, 1.000000)">
    <ellipse
      id="椭圆形"
      fill="#EDEEF2"
      opacity="0.3"
      filter="url(#filter-1)"
      cx="73.0800017"
      cy="115.920003"
      rx="73.0800017"
      ry="16.8000004"
    ></ellipse>
    <g id="编组-5" transform="translate(15.120000, 0.000000)">
      <polygon
        id="矩形"
        fill="#E2E4E9"
        points="19.2789848 49.5600011 99.1200023 48.7200011 117.600003 75.9297673 117.600003 92.313049 0 92.313049 0 75.0356267"
      ></polygon>
      <path
        d="M23.5200005,0 L94.0800002,0 C97.7913538,2.06413823e-16 100.8,3.00864655 100.8,6.72000015 L100.8,99.1200023 L100.8,99.1200023 L16.8000004,99.1200023 L16.8000004,6.72000015 C16.8000004,3.00864655 19.8086469,1.56994302e-15 23.5200005,0 Z"
        id="矩形"
        fill="#F9FAFB"
      ></path>
      <path
        d="M30.9200007,12.4400003 L86.6800019,12.4400003 C88.5356787,12.4400003 90.040002,13.9443236 90.040002,15.8000004 L90.040002,42.000001 C90.040002,43.8556778 88.5356787,45.360001 86.6800019,45.360001 L30.9200007,45.360001 C29.0643239,45.360001 27.5600006,43.8556778 27.5600006,42.000001 L27.5600006,15.8000004 C27.5600006,13.9443236 29.0643239,12.4400003 30.9200007,12.4400003 Z"
        id="矩形"
        fill="#E8EAEE"
      ></path>
      <text
        id="&lt;/null&gt;"
        font-family="PingFangSC-Medium, PingFang SC"
        font-size="15.1200003"
        font-weight="400"
        fill="#BCBECD"
      >
        <tspan x="33.6000008" y="32.8000004">&lt;/null&gt;</tspan>
      </text>
      <rect id="矩形" fill="#E8EAEE" x="27.5600006" y="52.0800012" width="61.4800014" height="5.04000011" rx="2.52000006"></rect>
      <rect
        id="矩形备份"
        fill="#E8EAEE"
        x="27.5600006"
        y="63.8400014"
        width="61.4800014"
        height="5.04000011"
        rx="2.52000006"
      ></rect>
      <path
        d="M0,75.6000017 L29.280235,75.6000017 C32.0637502,75.6000017 34.3202352,77.8564866 34.3202352,80.6400018 L34.3202352,86.2591426 C34.3202352,89.0426578 36.5767201,91.2991427 39.3602353,91.2991427 L78.4136737,91.2991427 C81.1971889,91.2991427 83.4536738,89.0426578 83.4536738,86.2591426 L83.4536738,80.6400018 C83.4536738,77.8564866 85.7101587,75.6000017 88.4936739,75.6000017 L117.600003,75.6000017 L117.600003,75.6000017 L117.600003,110.880003 C117.600003,115.519195 113.839194,119.280003 109.200002,119.280003 L8.40000019,119.280003 C3.76080819,119.280003 -6.53729019e-15,115.519195 0,110.880003 L0,75.6000017 L0,75.6000017 Z"
        id="矩形"
        fill="#EDEFF2"
      ></path>
    </g>
  </g>
</g>
</svg>`;
var dragIcon = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fit="" preserveAspectRatio="xMidYMid meet" focusable="false"><g id="aijaction/drag--" stroke-width="1" fill-rule="evenodd"><g id="aij拖动" transform="translate(5 1)" fill-rule="nonzero"><path d="M1 2a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm4 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2zM1 6a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm4 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm-4 4a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm4 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm-4 4a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm4 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2z" id="aij形状结合"></path></g></g></svg>`;
var icons = {
  "angle-right": angleRight,
  "angle-down": angleDown,
  "plus-square": plusSquare,
  "minus-square": minusSquare,
  loading: loadingIcon,
  empty: emptyIcon,
  drag: dragIcon
};
var _GanttIconComponent = class _GanttIconComponent {
  set iconName(name) {
    this.setSvg(name);
  }
  constructor(elementRef) {
    this.elementRef = elementRef;
    this.isIcon = true;
  }
  setSvg(name) {
    const iconSvg = icons[name];
    if (iconSvg) {
      this.elementRef.nativeElement.innerHTML = iconSvg;
    } else {
      this.elementRef.nativeElement.innerHTML = "";
    }
  }
};
_GanttIconComponent.ɵfac = function GanttIconComponent_Factory(t) {
  return new (t || _GanttIconComponent)(ɵɵdirectiveInject(ElementRef));
};
_GanttIconComponent.ɵcmp = ɵɵdefineComponent({
  type: _GanttIconComponent,
  selectors: [["gantt-icon"]],
  hostVars: 2,
  hostBindings: function GanttIconComponent_HostBindings(rf, ctx) {
    if (rf & 2) {
      ɵɵclassProp("gantt-icon", ctx.isIcon);
    }
  },
  inputs: {
    iconName: "iconName"
  },
  standalone: true,
  features: [ɵɵStandaloneFeature],
  decls: 0,
  vars: 0,
  template: function GanttIconComponent_Template(rf, ctx) {
  },
  encapsulation: 2
});
var GanttIconComponent = _GanttIconComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GanttIconComponent, [{
    type: Component,
    args: [{
      selector: "gantt-icon",
      template: "",
      standalone: true
    }]
  }], () => [{
    type: ElementRef
  }], {
    isIcon: [{
      type: HostBinding,
      args: ["class.gantt-icon"]
    }],
    iconName: [{
      type: Input
    }]
  });
})();
var GanttLinkLine = class {
  constructor() {
  }
  generatePath(source, target, type) {
    if (source.before && source.after && target.before && target.after) {
      let path = "";
      switch (type) {
        case GanttLinkType.ss:
          path = this.generateSSPath(source, target);
          break;
        case GanttLinkType.ff:
          path = this.generateFFPath(source, target);
          break;
        case GanttLinkType.sf:
          path = this.generateFSAndSFPath(source, target, type);
          break;
        default:
          path = this.generateFSAndSFPath(source, target);
      }
      return path;
    }
  }
};
var GanttLinkLineCurve = class GanttLinkLineCurve2 extends GanttLinkLine {
  constructor(ganttUpper) {
    super();
    this.ganttUpper = ganttUpper;
  }
  generateSSPath(source, target) {
    const x1 = source.before.x;
    const y1 = source.before.y;
    const x4 = target.before.x;
    const y4 = target.before.y;
    const isMirror = y4 > y1 ? 0 : 1;
    const radius = Math.abs(y4 - y1) / 2;
    if (x4 > x1) {
      return `M ${x1} ${y1}
                    A ${radius} ${radius} 0 1 ${isMirror} ${x1} ${y4}
                    L ${x4} ${y4}`;
    } else {
      return `M ${x1} ${y1}
                    L ${x4} ${y1}
                    A ${radius} ${radius} 0 1 ${isMirror} ${x4} ${y4}`;
    }
  }
  generateFFPath(source, target) {
    const x1 = source.after.x;
    const y1 = source.after.y;
    const x4 = target.after.x;
    const y4 = target.after.y;
    const isMirror = y4 > y1 ? 1 : 0;
    const radius = Math.abs(y4 - y1) / 2;
    if (x4 > x1) {
      return `M ${x1} ${y1}
                    L ${x4} ${y1}
                    A ${radius} ${radius} 0 1 ${isMirror} ${x4} ${y4}`;
    } else {
      return `M ${x1} ${y1}
                    A ${radius} ${radius} 0 1 ${isMirror} ${x1} ${y4}
                    L ${x4} ${y4}`;
    }
  }
  generateFSAndSFPath(source, target, type) {
    let x1 = source.after.x;
    let y1 = source.after.y;
    let x4 = target.before.x;
    let y4 = target.before.y;
    const bezierWeight = 0.5;
    if (type === GanttLinkType.sf) {
      x1 = target.after.x;
      y1 = target.after.y;
      x4 = source.before.x;
      y4 = source.before.y;
    }
    let dx = Math.abs(x4 - x1) * bezierWeight;
    let x2 = x1 + dx;
    let x3 = x4 - dx;
    const centerX = (x1 + x4) / 2;
    const centerY = (y1 + y4) / 2;
    let controlX = this.ganttUpper.styles.lineHeight / 2;
    const controlY = this.ganttUpper.styles.lineHeight / 2;
    if (x1 >= x4) {
      if (Math.abs(y4 - y1) <= this.ganttUpper.styles.lineHeight) {
        return `M ${x1} ${y1}
                    C ${x1 + controlX} ${y1} ${x1 + controlX} ${y4 > y1 ? y1 + controlX : y1 - controlX} ${x1} ${y4 > y1 ? y1 + controlY : y1 - controlY}
                    L ${x4} ${y4 > y1 ? y4 - controlY : y4 + controlY}
                    C ${x4 - controlY} ${y4 > y1 ? y4 - controlY : y4 + controlY}  ${x4 - controlX} ${y4} ${x4} ${y4}
                    `;
      } else {
        controlX = this.ganttUpper.styles.lineHeight;
        return `M ${x1} ${y1}
                    C ${x1 + controlX} ${y1} ${x1 + controlX} ${y4 > y1 ? y1 + controlX : y1 - controlX} ${centerX} ${centerY}
                    C ${x4 - controlX} ${y4 > y1 ? y4 - controlX : y4 + controlX} ${x4 - controlX} ${y4} ${x4} ${y4}
                    `;
      }
    } else if (this.ganttUpper.linkOptions?.showArrow && x4 - x1 < 200) {
      dx = Math.max(Math.abs(y4 - y1) * bezierWeight, 60);
      x2 = x1 + dx;
      x3 = x4 - dx;
      return `M ${x1} ${y1} C ${x2} ${y1} ${x3} ${y4} ${x4} ${y4}`;
    }
    return `M ${x1} ${y1} C ${x2} ${y1} ${x3} ${y4} ${x4} ${y4}`;
  }
};
GanttLinkLineCurve = __decorate([__param(0, Inject(GANTT_UPPER_TOKEN))], GanttLinkLineCurve);
var GanttLinkLineStraight = class extends GanttLinkLine {
  constructor() {
    super();
    this.pathControl = 20;
  }
  generateSSPath(source, target) {
    const x1 = source.before.x;
    const y1 = source.before.y;
    const x4 = target.before.x;
    const y4 = target.before.y;
    const control = this.pathControl;
    return `M ${x1} ${y1}
                        L ${x4 > x1 ? x1 - control : x4 - control} ${y1}
                        L ${x4 > x1 ? x1 - control : x4 - control} ${y4}
                        L ${x4} ${y4}`;
  }
  generateFFPath(source, target) {
    const x1 = source.after.x;
    const y1 = source.after.y;
    const x4 = target.after.x;
    const y4 = target.after.y;
    const control = this.pathControl;
    return `M ${x1} ${y1}
                        L ${x4 > x1 ? x4 + control : x1 + control} ${y1}
                        L ${x4 > x1 ? x4 + control : x1 + control} ${y4}
                        L ${x4} ${y4}`;
  }
  generateFSAndSFPath(source, target, type) {
    let x1 = source.after.x;
    let y1 = source.after.y;
    let x4 = target.before.x;
    let y4 = target.before.y;
    const control = this.pathControl;
    if (type === GanttLinkType.sf) {
      x1 = target.after.x;
      y1 = target.after.y;
      x4 = source.before.x;
      y4 = source.before.y;
    }
    if (x4 - x1 >= 40) {
      return `M ${x1} ${y1}
                        L ${x1 + control} ${y1}
                        L ${x1 + control} ${y4}
                        L ${x4} ${y4}`;
    } else {
      return `M ${x1} ${y1}
                        L ${x1 + control} ${y1}
                        L ${x1 + control} ${y4 > y1 ? y1 + control : y1 - control}
                        L ${x4 - control} ${y4 > y1 ? y1 + control : y1 - control}
                        L ${x4 - control} ${y4}
                        L ${x4} ${y4}`;
    }
  }
};
function createLineGenerator(type, ganttUpper) {
  switch (type) {
    case GanttLinkLineType.curve:
      return new GanttLinkLineCurve(ganttUpper);
    case GanttLinkLineType.straight:
      return new GanttLinkLineStraight();
    default:
      throw new Error("gantt link path type invalid");
  }
}
var _GanttLinksComponent = class _GanttLinksComponent {
  constructor(ganttUpper, cdr, elementRef, ganttDragContainer, ngZone) {
    this.ganttUpper = ganttUpper;
    this.cdr = cdr;
    this.elementRef = elementRef;
    this.ganttDragContainer = ganttDragContainer;
    this.ngZone = ngZone;
    this.flatItems = [];
    this.lineClick = new EventEmitter();
    this.links = [];
    this.ganttLinkTypes = GanttLinkType;
    this.showArrow = false;
    this.linkItems = [];
    this.firstChange = true;
    this.unsubscribe$ = new Subject();
    this.ganttLinksOverlay = true;
  }
  ngOnInit() {
    this.linkLine = createLineGenerator(this.ganttUpper.linkOptions.lineType, this.ganttUpper);
    this.showArrow = this.ganttUpper.linkOptions.showArrow;
    this.firstChange = false;
    this.buildLinks();
    this.ganttDragContainer.dragStarted.pipe(takeUntil(this.unsubscribe$)).subscribe(() => {
      this.elementRef.nativeElement.style.visibility = "hidden";
    });
    merge(this.ganttUpper.viewChange, this.ganttUpper.expandChange, this.ganttUpper.view.start$, this.ganttUpper.dragEnded, this.ganttUpper.linkDragEnded, this.ngZone.onStable.pipe(take(1)).pipe(switchMap(() => this.ganttUpper.table?.dragDropped || EMPTY))).pipe(skip(1), debounceTime(0), takeUntil(this.unsubscribe$)).subscribe(() => {
      this.elementRef.nativeElement.style.visibility = "visible";
      this.buildLinks();
      this.cdr.detectChanges();
    });
  }
  ngOnChanges() {
    if (!this.firstChange) {
      this.buildLinks();
    }
  }
  computeItemPosition() {
    const lineHeight = this.ganttUpper.styles.lineHeight;
    const barHeight = this.ganttUpper.styles.barHeight;
    this.linkItems = [];
    this.flatItems.forEach((item, itemIndex) => {
      if (!item.hasOwnProperty("items")) {
        const ganttItem = item;
        if (ganttItem.refs) {
          const y = itemIndex * lineHeight + ganttItem.refs.y + barHeight / 2;
          this.linkItems.push(__spreadProps(__spreadValues({}, ganttItem), {
            before: {
              x: ganttItem.refs.x,
              y
            },
            after: {
              x: ganttItem.refs.x + ganttItem.refs.width,
              y
            }
          }));
        }
      }
    });
  }
  buildLinks() {
    this.computeItemPosition();
    this.links = [];
    this.linkItems.forEach((source) => {
      if (source.origin.start || source.origin.end) {
        source.links.forEach((link) => {
          const target = this.linkItems.find((item) => item.id === link.link);
          if (target && (target.origin.start || target.origin.end)) {
            let defaultColor = LinkColors.default;
            let activeColor = LinkColors.active;
            if (link.type === GanttLinkType.fs && source.end.getTime() > target.start.getTime()) {
              defaultColor = LinkColors.blocked;
              activeColor = LinkColors.blocked;
            }
            if (link.color) {
              if (typeof link.color === "string") {
                defaultColor = link.color;
                activeColor = link.color;
              } else {
                defaultColor = link.color.default;
                activeColor = link.color.active;
              }
            }
            this.links.push({
              path: this.linkLine.generatePath(source, target, link.type),
              source: source.origin,
              target: target.origin,
              type: link.type,
              color: defaultColor,
              defaultColor,
              activeColor
            });
          }
        });
      }
    });
  }
  trackBy(index) {
    return index;
  }
  onLineClick(event, link) {
    this.lineClick.emit({
      event,
      source: link.source,
      target: link.target
    });
  }
  mouseEnterPath(link, index) {
    link.color = link.activeColor || link.defaultColor;
    if (index < this.links.length - 1) {
      this.links.splice(index, 1);
      this.links.push(link);
    }
  }
  mouseLeavePath(link) {
    link.color = link.defaultColor;
  }
  ngOnDestroy() {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }
};
_GanttLinksComponent.ɵfac = function GanttLinksComponent_Factory(t) {
  return new (t || _GanttLinksComponent)(ɵɵdirectiveInject(GANTT_UPPER_TOKEN), ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(GanttDragContainer), ɵɵdirectiveInject(NgZone));
};
_GanttLinksComponent.ɵcmp = ɵɵdefineComponent({
  type: _GanttLinksComponent,
  selectors: [["gantt-links-overlay"]],
  hostVars: 2,
  hostBindings: function GanttLinksComponent_HostBindings(rf, ctx) {
    if (rf & 2) {
      ɵɵclassProp("gantt-links-overlay", ctx.ganttLinksOverlay);
    }
  },
  inputs: {
    flatItems: "flatItems"
  },
  outputs: {
    lineClick: "lineClick"
  },
  standalone: true,
  features: [ɵɵNgOnChangesFeature, ɵɵStandaloneFeature],
  decls: 3,
  vars: 3,
  consts: [[1, "gantt-links-overlay-main"], [4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "link-dragging-line"], ["fill", "transparent", "stroke-width", "2", "pointer-events", "none"], ["stroke", "transparent", "stroke-width", "9", "fill", "none", "cursor", "pointer", 1, "link-line", 3, "click", "mouseenter", "mouseleave"], [4, "ngIf"], ["markerUnits", "strokeWidth", "markerWidth", "5", "markerHeight", "4", "refX", "5", "refY", "2", "orient", "180", 3, "id", 4, "ngIf", "ngIfElse"], ["markerEnd", ""], ["markerUnits", "strokeWidth", "markerWidth", "5", "markerHeight", "4", "refX", "5", "refY", "2", "orient", "180", 3, "id"], ["d", "M 0 0 L 5 2 L 0 4 z"], ["markerUnits", "strokeWidth", "markerWidth", "5", "markerHeight", "4", "refX", "5", "refY", "2", "orient", "auto", 3, "id"]],
  template: function GanttLinksComponent_Template(rf, ctx) {
    if (rf & 1) {
      ɵɵnamespaceSVG();
      ɵɵelementStart(0, "svg", 0);
      ɵɵtemplate(1, GanttLinksComponent__svg_ng_container_1_Template, 5, 5, "ng-container", 1);
      ɵɵelement(2, "line", 2);
      ɵɵelementEnd();
    }
    if (rf & 2) {
      ɵɵattribute("width", ctx.ganttUpper.view.width);
      ɵɵadvance();
      ɵɵproperty("ngForOf", ctx.links)("ngForTrackBy", ctx.trackBy);
    }
  },
  dependencies: [NgForOf, NgIf],
  encapsulation: 2
});
var GanttLinksComponent = _GanttLinksComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GanttLinksComponent, [{
    type: Component,
    args: [{
      selector: "gantt-links-overlay",
      standalone: true,
      imports: [NgForOf, NgIf],
      template: `<svg [attr.width]="ganttUpper.view.width" class="gantt-links-overlay-main">
  <ng-container *ngFor="let link of links; let i = index; trackBy: trackBy">
    <path
      [attr.d]="link.path"
      fill="transparent"
      stroke-width="2"
      [attr.stroke]="link.color"
      pointer-events="none"
      [attr.style]="link.type === ganttLinkTypes.sf ? 'marker-start: url(#triangle' + i + ')' : 'marker-end: url(#triangle' + i + ')'"
    ></path>

    <g>
      <path
        class="link-line"
        (click)="onLineClick($event, link)"
        [attr.d]="link.path"
        (mouseenter)="mouseEnterPath(link, i)"
        (mouseleave)="mouseLeavePath(link)"
        stroke="transparent"
        stroke-width="9"
        fill="none"
        cursor="pointer"
      ></path>
    </g>
    <defs *ngIf="showArrow">
      <marker
        *ngIf="link.type === ganttLinkTypes.sf; else markerEnd"
        [id]="'triangle' + i"
        markerUnits="strokeWidth"
        markerWidth="5"
        markerHeight="4"
        refX="5"
        refY="2"
        orient="180"
      >
        <path [attr.fill]="link.color" [attr.stroke]="link.color" d="M 0 0 L 5 2 L 0 4 z" />
      </marker>

      <ng-template #markerEnd>
        <marker [id]="'triangle' + i" markerUnits="strokeWidth" markerWidth="5" markerHeight="4" refX="5" refY="2" orient="auto">
          <path [attr.fill]="link.color" [attr.stroke]="link.color" d="M 0 0 L 5 2 L 0 4 z" />
        </marker>
      </ng-template>
    </defs>
  </ng-container>
  <line class="link-dragging-line"></line>
</svg>
`
    }]
  }], () => [{
    type: GanttUpper,
    decorators: [{
      type: Inject,
      args: [GANTT_UPPER_TOKEN]
    }]
  }, {
    type: ChangeDetectorRef
  }, {
    type: ElementRef
  }, {
    type: GanttDragContainer
  }, {
    type: NgZone
  }], {
    flatItems: [{
      type: Input
    }],
    lineClick: [{
      type: Output
    }],
    ganttLinksOverlay: [{
      type: HostBinding,
      args: ["class.gantt-links-overlay"]
    }]
  });
})();
var _GanttLoaderComponent = class _GanttLoaderComponent {
};
_GanttLoaderComponent.ɵfac = function GanttLoaderComponent_Factory(t) {
  return new (t || _GanttLoaderComponent)();
};
_GanttLoaderComponent.ɵcmp = ɵɵdefineComponent({
  type: _GanttLoaderComponent,
  selectors: [["gantt-loader"]],
  hostAttrs: [1, "gantt-loader", "gantt-loader-overlay"],
  standalone: true,
  features: [ɵɵStandaloneFeature],
  decls: 3,
  vars: 0,
  consts: [[1, "gantt-loader-wrapper"], [1, "gantt-loader-loading"], [1, "gantt-loader-loading-spot"]],
  template: function GanttLoaderComponent_Template(rf, ctx) {
    if (rf & 1) {
      ɵɵelementStart(0, "div", 0)(1, "div", 1);
      ɵɵelement(2, "span", 2);
      ɵɵelementEnd()();
    }
  },
  encapsulation: 2
});
var GanttLoaderComponent = _GanttLoaderComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GanttLoaderComponent, [{
    type: Component,
    args: [{
      selector: "gantt-loader",
      template: `
        <div class="gantt-loader-wrapper">
            <div class="gantt-loader-loading">
                <span class="gantt-loader-loading-spot"></span>
            </div>
        </div>
    `,
      host: {
        class: "gantt-loader gantt-loader-overlay"
      },
      standalone: true
    }]
  }], null, null);
})();
var _IsGanttRangeItemPipe = class _IsGanttRangeItemPipe {
  transform(value) {
    return value === GanttItemType.range;
  }
};
_IsGanttRangeItemPipe.ɵfac = function IsGanttRangeItemPipe_Factory(t) {
  return new (t || _IsGanttRangeItemPipe)();
};
_IsGanttRangeItemPipe.ɵpipe = ɵɵdefinePipe({
  name: "isGanttRangeItem",
  type: _IsGanttRangeItemPipe,
  pure: true,
  standalone: true
});
var IsGanttRangeItemPipe = _IsGanttRangeItemPipe;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IsGanttRangeItemPipe, [{
    type: Pipe,
    args: [{
      name: "isGanttRangeItem",
      standalone: true
    }]
  }], null, null);
})();
var _IsGanttBarItemPipe = class _IsGanttBarItemPipe {
  transform(value) {
    return value === GanttItemType.bar;
  }
};
_IsGanttBarItemPipe.ɵfac = function IsGanttBarItemPipe_Factory(t) {
  return new (t || _IsGanttBarItemPipe)();
};
_IsGanttBarItemPipe.ɵpipe = ɵɵdefinePipe({
  name: "isGanttBarItem",
  type: _IsGanttBarItemPipe,
  pure: true,
  standalone: true
});
var IsGanttBarItemPipe = _IsGanttBarItemPipe;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IsGanttBarItemPipe, [{
    type: Pipe,
    args: [{
      name: "isGanttBarItem",
      standalone: true
    }]
  }], null, null);
})();
var _IsGanttCustomItemPipe = class _IsGanttCustomItemPipe {
  transform(value) {
    return value === GanttItemType.custom;
  }
};
_IsGanttCustomItemPipe.ɵfac = function IsGanttCustomItemPipe_Factory(t) {
  return new (t || _IsGanttCustomItemPipe)();
};
_IsGanttCustomItemPipe.ɵpipe = ɵɵdefinePipe({
  name: "isGanttCustomItem",
  type: _IsGanttCustomItemPipe,
  pure: true,
  standalone: true
});
var IsGanttCustomItemPipe = _IsGanttCustomItemPipe;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IsGanttCustomItemPipe, [{
    type: Pipe,
    args: [{
      name: "isGanttCustomItem",
      standalone: true
    }]
  }], null, null);
})();
var _NgxGanttRangeComponent = class _NgxGanttRangeComponent extends GanttItemUpper {
  constructor(elementRef, ganttUpper) {
    super(elementRef, ganttUpper);
    this.ganttRangeClass = true;
  }
};
_NgxGanttRangeComponent.ɵfac = function NgxGanttRangeComponent_Factory(t) {
  return new (t || _NgxGanttRangeComponent)(ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(GANTT_UPPER_TOKEN));
};
_NgxGanttRangeComponent.ɵcmp = ɵɵdefineComponent({
  type: _NgxGanttRangeComponent,
  selectors: [["ngx-gantt-range"], ["gantt-range"]],
  hostVars: 2,
  hostBindings: function NgxGanttRangeComponent_HostBindings(rf, ctx) {
    if (rf & 2) {
      ɵɵclassProp("gantt-range", ctx.ganttRangeClass);
    }
  },
  standalone: true,
  features: [ɵɵInheritDefinitionFeature, ɵɵStandaloneFeature],
  decls: 1,
  vars: 1,
  consts: [[4, "ngIf"], [1, "gantt-range-main"], ["class", "gantt-range-main-progress", 3, "width", 4, "ngIf"], [1, "gantt-range-triangle", "left"], [1, "gantt-range-triangle", "right"], [3, "ngTemplateOutlet", "ngTemplateOutletContext"], [1, "gantt-range-main-progress"]],
  template: function NgxGanttRangeComponent_Template(rf, ctx) {
    if (rf & 1) {
      ɵɵtemplate(0, NgxGanttRangeComponent_ng_container_0_Template, 6, 6, "ng-container", 0);
    }
    if (rf & 2) {
      ɵɵproperty("ngIf", ctx.item.start && ctx.item.end);
    }
  },
  dependencies: [NgIf, NgTemplateOutlet],
  encapsulation: 2
});
var NgxGanttRangeComponent = _NgxGanttRangeComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgxGanttRangeComponent, [{
    type: Component,
    args: [{
      selector: "ngx-gantt-range,gantt-range",
      standalone: true,
      imports: [NgIf, NgTemplateOutlet],
      template: '<ng-container *ngIf="item.start && item.end">\n  <div class="gantt-range-main">\n    <div class="gantt-range-main-progress" *ngIf="item.progress >= 0" [style.width.%]="item.progress * 100"></div>\n  </div>\n  <div class="gantt-range-triangle left"></div>\n  <div class="gantt-range-triangle right"></div>\n  <ng-template [ngTemplateOutlet]="template" [ngTemplateOutletContext]="{ item: item.origin, refs: item.refs }"></ng-template>\n</ng-container>\n'
    }]
  }], () => [{
    type: ElementRef
  }, {
    type: GanttUpper,
    decorators: [{
      type: Inject,
      args: [GANTT_UPPER_TOKEN]
    }]
  }], {
    ganttRangeClass: [{
      type: HostBinding,
      args: ["class.gantt-range"]
    }]
  });
})();
var _GanttMainComponent = class _GanttMainComponent {
  constructor(ganttUpper) {
    this.ganttUpper = ganttUpper;
    this.barClick = new EventEmitter();
    this.lineClick = new EventEmitter();
    this.ganttMainClass = true;
  }
  trackBy(index, item) {
    return item.id || index;
  }
};
_GanttMainComponent.ɵfac = function GanttMainComponent_Factory(t) {
  return new (t || _GanttMainComponent)(ɵɵdirectiveInject(GANTT_UPPER_TOKEN));
};
_GanttMainComponent.ɵcmp = ɵɵdefineComponent({
  type: _GanttMainComponent,
  selectors: [["gantt-main"]],
  hostVars: 2,
  hostBindings: function GanttMainComponent_HostBindings(rf, ctx) {
    if (rf & 2) {
      ɵɵclassProp("gantt-main-container", ctx.ganttMainClass);
    }
  },
  inputs: {
    viewportItems: "viewportItems",
    flatItems: "flatItems",
    groupHeaderTemplate: "groupHeaderTemplate",
    itemTemplate: "itemTemplate",
    barTemplate: "barTemplate",
    rangeTemplate: "rangeTemplate",
    baselineTemplate: "baselineTemplate"
  },
  outputs: {
    barClick: "barClick",
    lineClick: "lineClick"
  },
  standalone: true,
  features: [ɵɵStandaloneFeature],
  decls: 3,
  vars: 5,
  consts: [[3, "flatItems", "lineClick"], [1, "gantt-main-groups"], [4, "ngFor", "ngForOf", "ngForTrackBy"], ["class", "gantt-group", 3, "ngClass", 4, "ngIf"], ["class", "gantt-item", 3, "height", "gantt-main-item-active", 4, "ngIf"], [1, "gantt-group", 3, "ngClass"], [3, "ngTemplateOutlet", "ngTemplateOutletContext"], [1, "gantt-item"], [4, "ngIf"], [3, "template", "item", 4, "ngIf"], [3, "item", "template", "barClick", 4, "ngIf"], [3, "baselineItem", "template", 4, "ngIf"], [3, "template", "item"], [3, "item", "template", "barClick"], [3, "baselineItem", "template"]],
  template: function GanttMainComponent_Template(rf, ctx) {
    if (rf & 1) {
      ɵɵelementStart(0, "gantt-links-overlay", 0);
      ɵɵlistener("lineClick", function GanttMainComponent_Template_gantt_links_overlay_lineClick_0_listener($event) {
        return ctx.lineClick.emit($event);
      });
      ɵɵelementEnd();
      ɵɵelementStart(1, "div", 1);
      ɵɵtemplate(2, GanttMainComponent_ng_container_2_Template, 3, 2, "ng-container", 2);
      ɵɵelementEnd();
    }
    if (rf & 2) {
      ɵɵproperty("flatItems", ctx.flatItems);
      ɵɵadvance();
      ɵɵstyleProp("width", ctx.ganttUpper.view.width, "px");
      ɵɵadvance();
      ɵɵproperty("ngForOf", ctx.viewportItems)("ngForTrackBy", ctx.trackBy);
    }
  },
  dependencies: [GanttLinksComponent, NgForOf, NgIf, NgClass, NgTemplateOutlet, NgxGanttRangeComponent, NgxGanttBarComponent, NgxGanttBaselineComponent, IsGanttRangeItemPipe, IsGanttBarItemPipe, IsGanttCustomItemPipe],
  encapsulation: 2
});
var GanttMainComponent = _GanttMainComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GanttMainComponent, [{
    type: Component,
    args: [{
      selector: "gantt-main",
      standalone: true,
      imports: [GanttLinksComponent, NgForOf, NgIf, NgClass, NgTemplateOutlet, NgxGanttRangeComponent, NgxGanttBarComponent, NgxGanttBaselineComponent, IsGanttRangeItemPipe, IsGanttBarItemPipe, IsGanttCustomItemPipe],
      template: '<gantt-links-overlay [flatItems]="flatItems" (lineClick)="lineClick.emit($event)"></gantt-links-overlay>\n<div class="gantt-main-groups" [style.width.px]="ganttUpper.view.width">\n  <ng-container *ngFor="let data of viewportItems; trackBy: trackBy">\n    <div class="gantt-group" [ngClass]="data.class" *ngIf="data.items">\n      <ng-template [ngTemplateOutlet]="groupHeaderTemplate" [ngTemplateOutletContext]="{ group: data }"></ng-template>\n    </div>\n    <div\n      *ngIf="!data.items"\n      class="gantt-item"\n      [style.height.px]="ganttUpper.styles.lineHeight"\n      [class.gantt-main-item-active]="ganttUpper.isSelected(data.id)"\n    >\n      <ng-container *ngIf="data.type | isGanttCustomItem">\n        <ng-template\n          [ngTemplateOutlet]="itemTemplate"\n          [ngTemplateOutletContext]="{\n            item: data.origin,\n            refs: data.refs,\n            baseline: ganttUpper.baselineItemsMap[data.id]?.origin,\n            baselineRefs: ganttUpper.baselineItemsMap[data.id]?.refs\n          }"\n        >\n        </ng-template>\n      </ng-container>\n\n      <ng-container *ngIf="(data.type | isGanttRangeItem) || (data.type | isGanttBarItem)">\n        <gantt-range *ngIf="data.type | isGanttRangeItem" [template]="rangeTemplate" [item]="data"></gantt-range>\n        <gantt-bar *ngIf="data.type | isGanttBarItem" [item]="data" [template]="barTemplate" (barClick)="barClick.emit($event)"></gantt-bar>\n        <gantt-baseline\n          *ngIf="ganttUpper.baselineItemsMap[data.id]"\n          [baselineItem]="ganttUpper.baselineItemsMap[data.id]"\n          [template]="baselineTemplate"\n        ></gantt-baseline>\n      </ng-container>\n    </div>\n  </ng-container>\n</div>\n'
    }]
  }], () => [{
    type: GanttUpper,
    decorators: [{
      type: Inject,
      args: [GANTT_UPPER_TOKEN]
    }]
  }], {
    viewportItems: [{
      type: Input
    }],
    flatItems: [{
      type: Input
    }],
    groupHeaderTemplate: [{
      type: Input
    }],
    itemTemplate: [{
      type: Input
    }],
    barTemplate: [{
      type: Input
    }],
    rangeTemplate: [{
      type: Input
    }],
    baselineTemplate: [{
      type: Input
    }],
    barClick: [{
      type: Output
    }],
    lineClick: [{
      type: Output
    }],
    ganttMainClass: [{
      type: HostBinding,
      args: ["class.gantt-main-container"]
    }]
  });
})();
var GANTT_ABSTRACT_TOKEN = new InjectionToken("gantt-abstract-token");
var supports = typeof window !== "undefined" && !!window.CSS && CSS.supports || (() => false);
function setStyleWithVendorPrefix({
  element,
  style,
  value
}) {
  element.style[style] = value;
  if (supports(`-webkit-${style}: ${value}`)) {
    element.style[`-webkit-${style}`] = value;
  }
}
var defaultColumnWidth = 100;
var minColumnWidth = 80;
var _GanttTableHeaderComponent = class _GanttTableHeaderComponent {
  constructor(elementRef, gantt, cdr) {
    this.elementRef = elementRef;
    this.gantt = gantt;
    this.cdr = cdr;
    this.tableWidth = 0;
    this.unsubscribe$ = new Subject();
    this.className = `gantt-table-header `;
  }
  ngOnInit() {
    this.columnsChange();
    this.columns.changes.pipe(takeUntil(this.unsubscribe$)).subscribe(() => {
      this.columnsChange();
      this.gantt.cdr.detectChanges();
    });
  }
  columnsChange() {
    let tableWidth = 0;
    this.columns.forEach((column) => {
      if (!column.columnWidth) {
        column.columnWidth = coerceCssPixelValue(defaultColumnWidth);
      }
      tableWidth += Number(column.columnWidth.replace("px", ""));
    });
    this.tableWidth = tableWidth;
  }
  dragFixed(config) {
    if (config.movedWidth < config.minWidth) {
      setStyleWithVendorPrefix({
        element: config.target,
        style: "transform",
        value: `translate3d(${config.minWidth - config.originWidth}px, 0, 0)`
      });
    }
  }
  onResizeStarted(event) {
    const target = event.source.element.nativeElement;
    this.dragStartLeft = target.getBoundingClientRect().left;
  }
  onResizeMoved(event, column) {
    const target = event.source.element.nativeElement;
    const left = target.getBoundingClientRect().left;
    let originWidth;
    let movedWidth;
    let minWidth;
    if (column) {
      originWidth = parseInt(column.columnWidth, 10);
      movedWidth = originWidth + (left - this.dragStartLeft);
      minWidth = minColumnWidth;
    } else {
      originWidth = this.elementRef.nativeElement.getBoundingClientRect().width;
      movedWidth = originWidth + (left - this.dragStartLeft);
      minWidth = minColumnWidth * this.columns.length;
    }
    this.dragFixed({
      target,
      originWidth,
      movedWidth,
      minWidth
    });
    this.showAuxiliaryLine(event);
  }
  onResizeEnded(event, column) {
    const beforeWidth = parseInt(column.columnWidth, 10);
    const target = event.source.element.nativeElement;
    const left = target.getBoundingClientRect().left;
    const width = parseInt(column.columnWidth, 10) + (left - this.dragStartLeft);
    const columnWidth = Math.max(width || 0, minColumnWidth);
    column.columnWidth = coerceCssPixelValue(columnWidth);
    if (this.gantt.table) {
      this.gantt.table.columnChanges.emit({
        columns: this.columns
      });
    }
    this.tableWidth = this.tableWidth - beforeWidth + columnWidth;
    this.hideAuxiliaryLine();
    event.source.reset();
  }
  onOverallResizeEnded(event) {
    const target = event.source.element.nativeElement;
    const left = target.getBoundingClientRect().left;
    const tableWidth = this.elementRef.nativeElement.getBoundingClientRect().width;
    const dragWidth = left - this.dragStartLeft;
    let tempWidth = 0;
    this.columns.forEach((column) => {
      const lastColumnWidth = parseInt(column.columnWidth, 10);
      const distributeWidth = parseInt(String(dragWidth * (lastColumnWidth / tableWidth)), 10);
      const columnWidth = Math.max(lastColumnWidth + distributeWidth || 0, minColumnWidth);
      column.columnWidth = coerceCssPixelValue(columnWidth);
      tempWidth += columnWidth;
    });
    this.tableWidth = tempWidth;
    if (this.gantt.table) {
      this.gantt.table.columnChanges.emit({
        columns: this.columns
      });
    }
    this.hideAuxiliaryLine();
    event.source.reset();
  }
  showAuxiliaryLine(event) {
    const tableRect = this.elementRef.nativeElement.getBoundingClientRect();
    const targetRect = event.source.element.nativeElement.getBoundingClientRect();
    const distance = {
      x: targetRect.left - tableRect.left,
      y: targetRect.top - tableRect.top
    };
    this.resizeLineElementRef.nativeElement.style.left = `${distance.x}px`;
    this.resizeLineElementRef.nativeElement.style.display = "block";
  }
  hideAuxiliaryLine() {
    this.resizeLineElementRef.nativeElement.style.display = "none";
  }
  ngOnDestroy() {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }
};
_GanttTableHeaderComponent.ɵfac = function GanttTableHeaderComponent_Factory(t) {
  return new (t || _GanttTableHeaderComponent)(ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(GANTT_ABSTRACT_TOKEN), ɵɵdirectiveInject(ChangeDetectorRef));
};
_GanttTableHeaderComponent.ɵcmp = ɵɵdefineComponent({
  type: _GanttTableHeaderComponent,
  selectors: [["gantt-table-header"]],
  viewQuery: function GanttTableHeaderComponent_Query(rf, ctx) {
    if (rf & 1) {
      ɵɵviewQuery(_c12, 7);
    }
    if (rf & 2) {
      let _t;
      ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.resizeLineElementRef = _t.first);
    }
  },
  hostVars: 2,
  hostBindings: function GanttTableHeaderComponent_HostBindings(rf, ctx) {
    if (rf & 2) {
      ɵɵclassMap(ctx.className);
    }
  },
  inputs: {
    columns: "columns"
  },
  standalone: true,
  features: [ɵɵStandaloneFeature],
  decls: 5,
  vars: 1,
  consts: [[1, "gantt-table-header-container"], ["class", "gantt-table-column", 3, "width", 4, "ngFor", "ngForOf"], ["cdkDrag", "", "cdkDragLockAxis", "x", "cdkDragBoundary", ".gantt", 1, "table-resize-handle", 3, "cdkDragMoved", "cdkDragStarted", "cdkDragEnded"], [1, "table-resize-auxiliary-line"], ["resizeLine", ""], [1, "gantt-table-column"], [3, "ngTemplateOutlet", 4, "ngIf", "ngIfElse"], ["default", ""], ["cdkDrag", "", "cdkDragLockAxis", "x", "cdkDragBoundary", ".gantt", 1, "column-resize-handle", 3, "cdkDragMoved", "cdkDragStarted", "cdkDragEnded"], [3, "ngTemplateOutlet"]],
  template: function GanttTableHeaderComponent_Template(rf, ctx) {
    if (rf & 1) {
      ɵɵelementStart(0, "div", 0);
      ɵɵtemplate(1, GanttTableHeaderComponent_div_1_Template, 5, 4, "div", 1);
      ɵɵelementEnd();
      ɵɵelementStart(2, "div", 2);
      ɵɵlistener("cdkDragMoved", function GanttTableHeaderComponent_Template_div_cdkDragMoved_2_listener($event) {
        return ctx.onResizeMoved($event);
      })("cdkDragStarted", function GanttTableHeaderComponent_Template_div_cdkDragStarted_2_listener($event) {
        return ctx.onResizeStarted($event);
      })("cdkDragEnded", function GanttTableHeaderComponent_Template_div_cdkDragEnded_2_listener($event) {
        return ctx.onOverallResizeEnded($event);
      });
      ɵɵelementEnd();
      ɵɵelement(3, "div", 3, 4);
    }
    if (rf & 2) {
      ɵɵadvance();
      ɵɵproperty("ngForOf", ctx.columns);
    }
  },
  dependencies: [NgForOf, NgIf, NgTemplateOutlet, CdkDrag],
  encapsulation: 2
});
var GanttTableHeaderComponent = _GanttTableHeaderComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GanttTableHeaderComponent, [{
    type: Component,
    args: [{
      selector: "gantt-table-header",
      standalone: true,
      imports: [NgForOf, NgIf, NgTemplateOutlet, CdkDrag],
      template: '<div class="gantt-table-header-container">\n  <div class="gantt-table-column" *ngFor="let column of columns; let i = index" [style.width]="column.columnWidth">\n    <ng-container *ngIf="column.headerTemplateRef; else default" [ngTemplateOutlet]="column.headerTemplateRef"> </ng-container>\n    <ng-template #default>\n      {{ column.name }}\n    </ng-template>\n    <div\n      class="column-resize-handle"\n      cdkDrag\n      cdkDragLockAxis="x"\n      cdkDragBoundary=".gantt"\n      (cdkDragMoved)="onResizeMoved($event, column)"\n      (cdkDragStarted)="onResizeStarted($event)"\n      (cdkDragEnded)="onResizeEnded($event, column)"\n    ></div>\n  </div>\n</div>\n\n<div\n  class="table-resize-handle"\n  cdkDrag\n  cdkDragLockAxis="x"\n  cdkDragBoundary=".gantt"\n  (cdkDragMoved)="onResizeMoved($event)"\n  (cdkDragStarted)="onResizeStarted($event)"\n  (cdkDragEnded)="onOverallResizeEnded($event)"\n></div>\n\n<div #resizeLine class="table-resize-auxiliary-line"></div>\n'
    }]
  }], () => [{
    type: ElementRef
  }, {
    type: void 0,
    decorators: [{
      type: Inject,
      args: [GANTT_ABSTRACT_TOKEN]
    }]
  }, {
    type: ChangeDetectorRef
  }], {
    columns: [{
      type: Input
    }],
    resizeLineElementRef: [{
      type: ViewChild,
      args: ["resizeLine", {
        static: true
      }]
    }],
    className: [{
      type: HostBinding,
      args: ["class"]
    }]
  });
})();
var _GanttTableBodyComponent = class _GanttTableBodyComponent {
  set viewportItems(data) {
    const firstData = data[0];
    if (firstData && firstData.hasOwnProperty("items")) {
      this.hasGroup = true;
    }
    this.ganttTableEmptyClass = data?.length ? false : true;
    this._viewportItems = data;
  }
  get viewportItems() {
    return this._viewportItems;
  }
  constructor(gantt, ganttUpper, cdr, document2) {
    this.gantt = gantt;
    this.ganttUpper = ganttUpper;
    this.cdr = cdr;
    this.document = document2;
    this.draggable = false;
    this.dragDropped = new EventEmitter();
    this.dragStarted = new EventEmitter();
    this.dragEnded = new EventEmitter();
    this.itemClick = new EventEmitter();
    this.ganttTableClass = true;
    this.ganttTableEmptyClass = false;
    this.ganttTableDragging = false;
    this.hasExpandIcon = false;
    this.itemDragsMap = /* @__PURE__ */ new Map();
    this.itemDragMoved = new Subject();
    this.destroy$ = new Subject();
  }
  ngOnInit() {
    this.columns.changes.pipe(startWith(this.columns), takeUntil(this.destroy$)).subscribe(() => {
      this.hasExpandIcon = false;
      this.columns.forEach((column) => {
        if (!column.columnWidth) {
          column.columnWidth = coerceCssPixelValue(defaultColumnWidth);
        }
        if (column.showExpandIcon) {
          this.hasExpandIcon = true;
        }
      });
      this.cdr.detectChanges();
    });
  }
  ngAfterViewInit() {
    this.cdkDrags.changes.pipe(startWith(this.cdkDrags), takeUntil(this.destroy$)).subscribe((drags) => {
      this.itemDragsMap.clear();
      drags.forEach((drag) => {
        if (drag.data) {
          this.itemDragsMap.set(drag.element.nativeElement, drag);
        }
      });
    });
    this.itemDragMoved.pipe(
      auditTime(30),
      //  auditTime 可能会导致拖动结束后仍然执行 moved ，所以通过判断 dragging 状态来过滤无效 moved
      filter((event) => event.source._dragRef.isDragging()),
      takeUntil(this.destroy$)
    ).subscribe((event) => {
      this.onItemDragMoved(event);
    });
  }
  expandGroup(group) {
    this.gantt.expandGroup(group);
  }
  expandChildren(event, item) {
    event.stopPropagation();
    this.gantt.expandChildren(item);
  }
  onItemDragStarted(event) {
    this.ganttTableDragging = true;
    const children = this.getChildrenElementsByElement(event.source.element.nativeElement);
    children.forEach((element) => {
      element.classList.add("drag-item-hide");
    });
    this.dragStarted.emit({
      source: event.source.data?.origin,
      sourceParent: this.getParentByItem(event.source.data)?.origin
    });
  }
  emitItemDragMoved(event) {
    this.itemDragMoved.next(event);
  }
  onItemDragMoved(event) {
    let currentPointElement = this.document.elementFromPoint(event.pointerPosition.x, event.pointerPosition.y);
    if (!currentPointElement) {
      this.cleanupDragArtifacts();
      return;
    }
    let targetElement = currentPointElement.classList.contains("gantt-table-item") ? currentPointElement : currentPointElement.closest(".gantt-table-item");
    if (!targetElement) {
      this.cleanupDragArtifacts();
      return;
    }
    this.itemDropTarget = {
      id: this.itemDragsMap.get(targetElement)?.data.id,
      position: this.getTargetPosition(targetElement, event)
    };
    if (this.dropEnterPredicate) {
      const targetDragRef = this.itemDragsMap.get(targetElement);
      if (this.dropEnterPredicate({
        source: event.source.data.origin,
        target: targetDragRef.data.origin,
        dropPosition: this.itemDropTarget.position
      })) {
        this.showDropPositionPlaceholder(targetElement);
      } else {
        this.itemDropTarget = null;
        this.cleanupDragArtifacts(false);
      }
    } else {
      this.showDropPositionPlaceholder(targetElement);
    }
  }
  onItemDragEnded(event) {
    this.ganttTableDragging = false;
    this.dragEnded.emit({
      source: event.source.data?.origin,
      sourceParent: this.getParentByItem(event.source.data)?.origin
    });
    const children = this.getChildrenElementsByElement(event.source.element.nativeElement);
    children.forEach((element) => {
      element.classList.remove("drag-item-hide");
    });
  }
  onListDropped(event) {
    if (!this.itemDropTarget) {
      return;
    }
    const sourceItem = event.item.data;
    const sourceParent = this.getParentByItem(sourceItem);
    const sourceChildren = this.getExpandChildrenByDrag(event.item);
    const targetDragRef = this.cdkDrags.find((item) => item.data?.id === this.itemDropTarget.id);
    const targetItem = targetDragRef?.data;
    const targetParent = this.getParentByItem(targetItem);
    this.removeItem(sourceItem, sourceChildren);
    switch (this.itemDropTarget.position) {
      case "before":
      case "after":
        this.insertItem(targetItem, sourceItem, sourceChildren, this.itemDropTarget.position);
        sourceItem.updateLevel(targetItem.level);
        break;
      case "inside":
        this.insertChildrenItem(targetItem, sourceItem, sourceChildren);
        sourceItem.updateLevel(targetItem.level + 1);
        break;
    }
    this.dragDropped.emit({
      source: sourceItem.origin,
      sourceParent: sourceParent?.origin,
      target: targetItem.origin,
      targetParent: targetParent?.origin,
      dropPosition: this.itemDropTarget.position
    });
    this.cleanupDragArtifacts(true);
  }
  trackBy(index, item) {
    return item.id || index;
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  removeItem(item, children) {
    this.viewportItems.splice(this.viewportItems.indexOf(item), 1 + children.length);
    this.flatItems.splice(this.flatItems.indexOf(item), 1 + children.length);
  }
  insertItem(target, inserted, children, position) {
    if (position === "before") {
      this.viewportItems.splice(this.viewportItems.indexOf(target), 0, inserted, ...children);
      this.flatItems.splice(this.flatItems.indexOf(target), 0, inserted, ...children);
    } else {
      const dragRef = this.cdkDrags.find((drag) => drag.data === target);
      let childrenCount = 0;
      if (target.expanded) {
        childrenCount = this.getChildrenElementsByElement(dragRef.element.nativeElement)?.length || 0;
      }
      this.viewportItems.splice(this.viewportItems.indexOf(target) + 1 + childrenCount, 0, inserted, ...children);
      this.flatItems.splice(this.flatItems.indexOf(target) + 1 + childrenCount, 0, inserted, ...children);
    }
  }
  insertChildrenItem(target, inserted, children) {
    if (target.expanded) {
      this.viewportItems.splice(this.viewportItems.indexOf(target) + target.children.length + 1, 0, inserted, ...children);
      this.flatItems.splice(this.flatItems.indexOf(target) + target.children.length + 1, 0, inserted, ...children);
    }
    target.children.push(inserted);
  }
  getParentByItem(item) {
    return (this.flatItems || []).find((n) => {
      return n.children?.includes(item);
    });
  }
  getExpandChildrenByDrag(dragRef) {
    if (!dragRef.data.expanded) {
      return [];
    } else {
      const childrenElements = this.getChildrenElementsByElement(dragRef.element.nativeElement);
      return childrenElements.map((element) => this.itemDragsMap.get(element).data);
    }
  }
  getChildrenElementsByElement(dragElement) {
    const children = [];
    const dragRef = this.itemDragsMap.get(dragElement);
    let nextElement = (dragRef.getPlaceholderElement() || dragElement).nextElementSibling;
    let nextDragRef = this.itemDragsMap.get(nextElement);
    while (nextDragRef && nextDragRef.data.level > dragRef.data.level) {
      children.push(nextElement);
      nextElement = nextElement.nextElementSibling;
      nextDragRef = this.itemDragsMap.get(nextElement);
    }
    return children;
  }
  getTargetPosition(target, event) {
    const targetRect = target.getBoundingClientRect();
    const beforeOrAfterGap = targetRect.height * 0.3;
    if (event.pointerPosition.y - targetRect.top < beforeOrAfterGap) {
      return "before";
    } else if (event.pointerPosition.y >= targetRect.bottom - beforeOrAfterGap) {
      return "after";
    } else {
      return "inside";
    }
  }
  showDropPositionPlaceholder(targetElement) {
    this.cleanupDragArtifacts();
    if (this.itemDropTarget && targetElement) {
      targetElement.classList.add(`drop-position-${this.itemDropTarget.position}`);
    }
  }
  cleanupDragArtifacts(dropped = false) {
    if (dropped) {
      this.itemDropTarget = null;
      this.document.querySelectorAll(".drag-item-hide").forEach((element) => element.classList.remove("drag-item-hide"));
    }
    this.document.querySelectorAll(".drop-position-before").forEach((element) => element.classList.remove("drop-position-before"));
    this.document.querySelectorAll(".drop-position-after").forEach((element) => element.classList.remove("drop-position-after"));
    this.document.querySelectorAll(".drop-position-inside").forEach((element) => element.classList.remove("drop-position-inside"));
  }
};
_GanttTableBodyComponent.ɵfac = function GanttTableBodyComponent_Factory(t) {
  return new (t || _GanttTableBodyComponent)(ɵɵdirectiveInject(GANTT_ABSTRACT_TOKEN), ɵɵdirectiveInject(GANTT_UPPER_TOKEN), ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(DOCUMENT));
};
_GanttTableBodyComponent.ɵcmp = ɵɵdefineComponent({
  type: _GanttTableBodyComponent,
  selectors: [["gantt-table-body"]],
  viewQuery: function GanttTableBodyComponent_Query(rf, ctx) {
    if (rf & 1) {
      ɵɵviewQuery(CdkDrag, 5);
    }
    if (rf & 2) {
      let _t;
      ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.cdkDrags = _t);
    }
  },
  hostVars: 8,
  hostBindings: function GanttTableBodyComponent_HostBindings(rf, ctx) {
    if (rf & 2) {
      ɵɵclassProp("gantt-table-draggable", ctx.draggable)("gantt-table-body", ctx.ganttTableClass)("gantt-table-empty", ctx.ganttTableEmptyClass)("gantt-table-dragging", ctx.ganttTableDragging);
    }
  },
  inputs: {
    viewportItems: "viewportItems",
    flatItems: "flatItems",
    columns: "columns",
    groupTemplate: "groupTemplate",
    emptyTemplate: "emptyTemplate",
    rowBeforeTemplate: "rowBeforeTemplate",
    rowAfterTemplate: "rowAfterTemplate",
    draggable: "draggable",
    dropEnterPredicate: "dropEnterPredicate"
  },
  outputs: {
    dragDropped: "dragDropped",
    dragStarted: "dragStarted",
    dragEnded: "dragEnded",
    itemClick: "itemClick"
  },
  standalone: true,
  features: [ɵɵStandaloneFeature],
  decls: 3,
  vars: 5,
  consts: [["cdkDropList", "", 1, "gantt-table-body-container", 3, "cdkDropListAutoScrollStep", "cdkDropListData", "cdkDropListSortingDisabled", "cdkDropListDropped"], [4, "ngIf"], [3, "ngTemplateOutlet"], ["iconName", "empty", 1, "empty-icon"], [1, "empty-text"], [4, "ngFor", "ngForOf", "ngForTrackBy"], ["class", "gantt-table-group", 3, "ngClass", 4, "ngIf"], ["cdkDrag", "", "class", "gantt-table-item", 3, "cdkDragData", "cdkDragDisabled", "gantt-table-item-with-group", "gantt-table-item-first-level-group", "height", "lineHeight", "gantt-table-item-active", "click", "cdkDragStarted", "cdkDragEnded", "cdkDragMoved", 4, "ngIf"], [1, "gantt-table-group", 3, "ngClass"], [1, "gantt-table-group-title", 3, "click"], [1, "expand-icon", 3, "iconName"], [4, "ngIf", "ngIfElse"], ["default", ""], [3, "ngTemplateOutlet", "ngTemplateOutletContext"], [1, "group-title"], ["cdkDrag", "", 1, "gantt-table-item", 3, "cdkDragData", "cdkDragDisabled", "click", "cdkDragStarted", "cdkDragEnded", "cdkDragMoved"], [3, "classList", "width", 4, "ngFor", "ngForOf"], [3, "classList"], ["class", "gantt-drag-handle", "iconName", "drag", "cdkDragHandle", "", 3, "cdkDragHandleDisabled", 4, "ngIf"], ["class", "gantt-expand-icon", 3, "marginLeft", 4, "ngIf"], [1, "gantt-table-column-content"], ["iconName", "drag", "cdkDragHandle", "", 1, "gantt-drag-handle", 3, "cdkDragHandleDisabled"], [1, "gantt-expand-icon"], ["class", "expand-icon", 3, "iconName", "click", 4, "ngIf"], [3, "iconName", 4, "ngIf"], [1, "expand-icon", 3, "iconName", "click"], [3, "iconName"]],
  template: function GanttTableBodyComponent_Template(rf, ctx) {
    if (rf & 1) {
      ɵɵelementStart(0, "div", 0);
      ɵɵlistener("cdkDropListDropped", function GanttTableBodyComponent_Template_div_cdkDropListDropped_0_listener($event) {
        return ctx.onListDropped($event);
      });
      ɵɵtemplate(1, GanttTableBodyComponent_ng_container_1_Template, 3, 2, "ng-container", 1)(2, GanttTableBodyComponent_ng_container_2_Template, 2, 2, "ng-container", 1);
      ɵɵelementEnd();
    }
    if (rf & 2) {
      ɵɵproperty("cdkDropListAutoScrollStep", 6)("cdkDropListData", ctx.viewportItems)("cdkDropListSortingDisabled", true);
      ɵɵadvance();
      ɵɵproperty("ngIf", !(ctx.viewportItems == null ? null : ctx.viewportItems.length));
      ɵɵadvance();
      ɵɵproperty("ngIf", ctx.viewportItems && ctx.viewportItems.length > 0);
    }
  },
  dependencies: [CdkDropList, NgIf, GanttIconComponent, NgTemplateOutlet, NgForOf, NgClass, CdkDrag, CdkDragHandle, IsGanttRangeItemPipe],
  encapsulation: 2
});
var GanttTableBodyComponent = _GanttTableBodyComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GanttTableBodyComponent, [{
    type: Component,
    args: [{
      selector: "gantt-table-body",
      standalone: true,
      imports: [CdkDropList, NgIf, GanttIconComponent, NgTemplateOutlet, NgForOf, NgClass, CdkDrag, CdkDragHandle, IsGanttRangeItemPipe],
      template: `<div
  class="gantt-table-body-container"
  cdkDropList
  [cdkDropListAutoScrollStep]="6"
  [cdkDropListData]="viewportItems"
  [cdkDropListSortingDisabled]="true"
  (cdkDropListDropped)="onListDropped($event)"
>
  <ng-container *ngIf="!viewportItems?.length">
    <ng-container *ngIf="!emptyTemplate">
      <gantt-icon class="empty-icon" iconName="empty"></gantt-icon>
      <div class="empty-text">没有数据</div>
    </ng-container>
    <ng-template [ngTemplateOutlet]="emptyTemplate"></ng-template>
  </ng-container>

  <ng-container *ngIf="viewportItems && viewportItems.length > 0">
    <ng-container *ngFor="let item of viewportItems; trackBy: trackBy">
      <div class="gantt-table-group" [ngClass]="item.class" *ngIf="item.items">
        <div class="gantt-table-group-title" [class.expanded]="item.expanded" (click)="expandGroup(item)">
          <gantt-icon class="expand-icon" [iconName]="item.expanded ? 'angle-down' : 'angle-right'"></gantt-icon>
          <ng-container *ngIf="groupTemplate; else default">
            <ng-template
              [ngTemplateOutlet]="groupTemplate"
              [ngTemplateOutletContext]="{ $implicit: item.origin, group: item.origin }"
            ></ng-template>
          </ng-container>
          <ng-template #default>
            <span class="group-title">{{ item.title }}</span>
          </ng-template>
        </div>
      </div>

      <div
        *ngIf="!item.items"
        (click)="itemClick.emit({ event: $event, selectedValue: item.origin })"
        cdkDrag
        [cdkDragData]="item"
        [cdkDragDisabled]="(draggable && item.itemDraggable === false) || !draggable"
        (cdkDragStarted)="onItemDragStarted($event)"
        (cdkDragEnded)="onItemDragEnded($event)"
        (cdkDragMoved)="emitItemDragMoved($event)"
        class="gantt-table-item"
        [class.gantt-table-item-with-group]="hasGroup"
        [class.gantt-table-item-first-level-group]="item.level === 0 && (item.type | isGanttRangeItem)"
        [style.height.px]="gantt.styles.lineHeight"
        [style.lineHeight.px]="gantt.styles.lineHeight"
        [class.gantt-table-item-active]="ganttUpper.isSelected(item.id)"
      >
        <ng-template
          [ngTemplateOutlet]="rowBeforeTemplate"
          [ngTemplateOutletContext]="{ $implicit: item.origin, item: item.origin }"
        ></ng-template>

        <div [classList]="column.classList" *ngFor="let column of columns; let first = first" [style.width]="column.columnWidth">
          <!-- drag icon -->
          <gantt-icon
            *ngIf="first && draggable"
            class="gantt-drag-handle"
            iconName="drag"
            cdkDragHandle
            [cdkDragHandleDisabled]="(draggable && item.itemDraggable === false) || !draggable"
          ></gantt-icon>
          <!-- expand icon -->
          <div
            *ngIf="column?.showExpandIcon || (!hasExpandIcon && first)"
            class="gantt-expand-icon"
            [style.marginLeft.px]="item.level * 20"
          >
            <ng-container *ngIf="item.level < gantt.maxLevel - 1 && ((gantt.async && item.expandable) || item.children?.length > 0)">
              <gantt-icon
                *ngIf="!item.loading"
                class="expand-icon"
                [iconName]="item.expanded ? 'angle-down' : 'angle-right'"
                (click)="expandChildren($event, item)"
              >
              </gantt-icon>
              <gantt-icon *ngIf="item.loading" [iconName]="'loading'"></gantt-icon>
            </ng-container>
          </div>
          <!-- column content -->
          <div class="gantt-table-column-content">
            <ng-template
              [ngTemplateOutlet]="column.templateRef"
              [ngTemplateOutletContext]="{ $implicit: item.origin, item: item.origin }"
            ></ng-template>
          </div>
        </div>
        <ng-template
          [ngTemplateOutlet]="rowAfterTemplate"
          [ngTemplateOutletContext]="{ $implicit: item.origin, item: item.origin }"
        ></ng-template>
      </div>
    </ng-container>
  </ng-container>
</div>
`
    }]
  }], () => [{
    type: void 0,
    decorators: [{
      type: Inject,
      args: [GANTT_ABSTRACT_TOKEN]
    }]
  }, {
    type: GanttUpper,
    decorators: [{
      type: Inject,
      args: [GANTT_UPPER_TOKEN]
    }]
  }, {
    type: ChangeDetectorRef
  }, {
    type: Document,
    decorators: [{
      type: Inject,
      args: [DOCUMENT]
    }]
  }], {
    viewportItems: [{
      type: Input
    }],
    flatItems: [{
      type: Input
    }],
    columns: [{
      type: Input
    }],
    groupTemplate: [{
      type: Input
    }],
    emptyTemplate: [{
      type: Input
    }],
    rowBeforeTemplate: [{
      type: Input
    }],
    rowAfterTemplate: [{
      type: Input
    }],
    draggable: [{
      type: HostBinding,
      args: ["class.gantt-table-draggable"]
    }, {
      type: Input
    }],
    dropEnterPredicate: [{
      type: Input
    }],
    dragDropped: [{
      type: Output
    }],
    dragStarted: [{
      type: Output
    }],
    dragEnded: [{
      type: Output
    }],
    itemClick: [{
      type: Output
    }],
    ganttTableClass: [{
      type: HostBinding,
      args: ["class.gantt-table-body"]
    }],
    ganttTableEmptyClass: [{
      type: HostBinding,
      args: ["class.gantt-table-empty"]
    }],
    ganttTableDragging: [{
      type: HostBinding,
      args: ["class.gantt-table-dragging"]
    }],
    cdkDrags: [{
      type: ViewChildren,
      args: [CdkDrag]
    }]
  });
})();
var _NgxGanttToolbarComponent = class _NgxGanttToolbarComponent {
  constructor(ganttUpper) {
    this.ganttUpper = ganttUpper;
    this.ganttItemClass = true;
    this.ganttViewsMap = keyBy(ganttViews, "value");
  }
  selectView(view) {
    this.ganttUpper.changeView(view);
  }
};
_NgxGanttToolbarComponent.ɵfac = function NgxGanttToolbarComponent_Factory(t) {
  return new (t || _NgxGanttToolbarComponent)(ɵɵdirectiveInject(GANTT_UPPER_TOKEN));
};
_NgxGanttToolbarComponent.ɵcmp = ɵɵdefineComponent({
  type: _NgxGanttToolbarComponent,
  selectors: [["ngx-gantt-toolbar"], ["gantt-toolbar"]],
  hostVars: 2,
  hostBindings: function NgxGanttToolbarComponent_HostBindings(rf, ctx) {
    if (rf & 2) {
      ɵɵclassProp("gantt-toolbar", ctx.ganttItemClass);
    }
  },
  inputs: {
    template: "template"
  },
  standalone: true,
  features: [ɵɵStandaloneFeature],
  decls: 3,
  vars: 2,
  consts: [[1, "toolbar-container"], [4, "ngIf"], [3, "ngTemplateOutlet"], ["class", "toolbar-views", 4, "ngIf"], [1, "toolbar-views"], [4, "ngFor", "ngForOf"], ["class", "toolbar-view", 3, "active", "click", 4, "ngIf"], [1, "toolbar-view", 3, "click"]],
  template: function NgxGanttToolbarComponent_Template(rf, ctx) {
    if (rf & 1) {
      ɵɵelementStart(0, "div", 0);
      ɵɵtemplate(1, NgxGanttToolbarComponent_ng_container_1_Template, 2, 1, "ng-container", 1)(2, NgxGanttToolbarComponent_ng_template_2_Template, 0, 0, "ng-template", 2);
      ɵɵelementEnd();
    }
    if (rf & 2) {
      ɵɵadvance();
      ɵɵproperty("ngIf", !ctx.template);
      ɵɵadvance();
      ɵɵproperty("ngTemplateOutlet", ctx.template);
    }
  },
  dependencies: [NgIf, NgForOf, NgTemplateOutlet],
  encapsulation: 2
});
var NgxGanttToolbarComponent = _NgxGanttToolbarComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgxGanttToolbarComponent, [{
    type: Component,
    args: [{
      selector: "ngx-gantt-toolbar,gantt-toolbar",
      standalone: true,
      imports: [NgIf, NgForOf, NgTemplateOutlet],
      template: '<div class="toolbar-container">\n  <ng-container *ngIf="!template">\n    <div class="toolbar-views" *ngIf="this.ganttUpper.toolbarOptions?.viewTypes?.length">\n      <ng-container *ngFor="let view of this.ganttUpper.toolbarOptions?.viewTypes">\n        <div class="toolbar-view" *ngIf="ganttViewsMap[view]" [class.active]="view === this.ganttUpper.viewType" (click)="selectView(view)">\n          {{ ganttViewsMap[view].name }}\n        </div>\n      </ng-container>\n    </div>\n  </ng-container>\n  <ng-template [ngTemplateOutlet]="template"></ng-template>\n</div>\n'
    }]
  }], () => [{
    type: GanttUpper,
    decorators: [{
      type: Inject,
      args: [GANTT_UPPER_TOKEN]
    }]
  }], {
    template: [{
      type: Input
    }],
    ganttItemClass: [{
      type: HostBinding,
      args: ["class.gantt-toolbar"]
    }]
  });
})();
var _GanttPrintService = class _GanttPrintService {
  constructor() {
  }
  setInlineStyles(targetElem) {
    const svgElements = Array.from(targetElem.getElementsByTagName("svg"));
    for (const svgElement of svgElements) {
      this.recursElementChildren(svgElement);
    }
  }
  recursElementChildren(node) {
    const transformProperties = ["fill", "color", "font-size", "stroke", "font", "text-anchor", "stroke-dasharray", "shape-rendering", "stroke-width"];
    if (!node.style) {
      return;
    }
    const styles = getComputedStyle(node);
    for (const transformProperty of transformProperties) {
      node.style[transformProperty] = styles[transformProperty];
    }
    for (const child of Array.from(node.childNodes)) {
      this.recursElementChildren(child);
    }
  }
  register(root) {
    this.root = root.nativeElement;
    this.mainContainer = this.root.getElementsByClassName("gantt-main-container")[0];
  }
  print(name = "download", ignoreElementClass) {
    return __async(this, null, function* () {
      const root = this.root;
      const mainContainer = this.mainContainer;
      const printWidth = root.offsetWidth;
      const printHeight = root.offsetHeight - mainContainer.offsetHeight + mainContainer.scrollHeight;
      const html2canvas = (yield import(
        /* webpackChunkName: 'html2canvas' */
        "./html2canvas.esm-N5B3ODLB.js"
      )).default;
      html2canvas(root, {
        logging: false,
        allowTaint: true,
        useCORS: true,
        width: printWidth,
        height: printHeight,
        ignoreElements: (element) => {
          if (ignoreElementClass && element.classList.contains(ignoreElementClass)) {
            return true;
          }
          if (element.classList.contains("gantt-calendar-today-overlay")) {
            return true;
          }
        },
        onclone: (cloneDocument) => {
          const ganttClass = root.className;
          const cloneGanttDom = cloneDocument.querySelector(`.${ganttClass.replace(/\s+/g, ".")}`);
          const cloneGanttContainerDom = cloneDocument.querySelector(".gantt-container");
          const cloneCalendarOverlay = cloneDocument.querySelector(".gantt-calendar-grid-main");
          const cloneLinksOverlay = cloneDocument.querySelector(".gantt-links-overlay-main");
          cloneGanttDom.style.width = `${printWidth}px`;
          cloneGanttDom.style.height = `${printHeight}px`;
          cloneGanttDom.style.overflow = `unset`;
          cloneGanttContainerDom.style.backgroundColor = "#fff";
          cloneCalendarOverlay.setAttribute("height", `${printHeight}`);
          cloneCalendarOverlay.setAttribute("style", `background: transparent`);
          if (cloneLinksOverlay) {
            cloneLinksOverlay.setAttribute("height", `${printHeight}`);
            cloneLinksOverlay.setAttribute("style", `height: ${printHeight}px`);
          }
          this.setInlineStyles(cloneGanttDom);
        }
      }).then((canvas) => {
        const link = document.createElement("a");
        const dataUrl = canvas.toDataURL("image/png");
        link.download = `${name}.png`;
        link.href = dataUrl;
        link.click();
      });
    });
  }
};
_GanttPrintService.ɵfac = function GanttPrintService_Factory(t) {
  return new (t || _GanttPrintService)();
};
_GanttPrintService.ɵprov = ɵɵdefineInjectable({
  token: _GanttPrintService,
  factory: _GanttPrintService.ɵfac
});
var GanttPrintService = _GanttPrintService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GanttPrintService, [{
    type: Injectable
  }], () => [], null);
})();
var _NgxGanttRootComponent = class _NgxGanttRootComponent {
  get view() {
    return this.ganttUpper.view;
  }
  onWindowResize() {
    this.computeScrollBarOffset();
  }
  constructor(elementRef, ngZone, dom, dragContainer, ganttUpper, printService) {
    this.elementRef = elementRef;
    this.ngZone = ngZone;
    this.dom = dom;
    this.dragContainer = dragContainer;
    this.ganttUpper = ganttUpper;
    this.printService = printService;
    this.verticalScrollbarWidth = 0;
    this.horizontalScrollbarHeight = 0;
    this.unsubscribe$ = new Subject();
    this.ganttUpper.dragContainer = dragContainer;
  }
  ngOnInit() {
    const onStable$ = this.ngZone.isStable ? from(Promise.resolve()) : this.ngZone.onStable.pipe(take(1));
    this.ngZone.runOutsideAngular(() => {
      onStable$.pipe(takeUntil(this.unsubscribe$)).subscribe(() => {
        this.dom.initialize(this.elementRef);
        if (this.printService) {
          this.printService.register(this.elementRef);
        }
        this.setupScrollClass();
        this.setupResize();
        this.setupViewScroll();
        this.elementRef.nativeElement.style.opacity = "1";
        this.ganttUpper.viewChange.pipe(startWith(null), takeUntil(this.unsubscribe$)).subscribe(() => {
          this.scrollToToday();
        });
        this.computeScrollBarOffset();
      });
    });
  }
  computeScrollBarOffset() {
    const ganttMainContainer = this.dom.mainContainer;
    const ganttVerticalScrollContainer = this.dom.verticalScrollContainer;
    let verticalScrollbarWidth = 0;
    if (ganttVerticalScrollContainer) {
      verticalScrollbarWidth = ganttVerticalScrollContainer.offsetWidth - ganttVerticalScrollContainer.clientWidth;
    } else {
      verticalScrollbarWidth = ganttMainContainer?.offsetWidth - ganttMainContainer?.clientWidth;
    }
    const horizontalScrollbarHeight = ganttMainContainer?.offsetHeight - ganttMainContainer?.clientHeight;
    this.verticalScrollbarWidth = verticalScrollbarWidth;
    this.horizontalScrollbarHeight = horizontalScrollbarHeight;
  }
  ngOnDestroy() {
    this.unsubscribe$.next();
  }
  setupViewScroll() {
    if (this.ganttUpper.disabledLoadOnScroll) {
      return;
    }
    this.dom.getViewerScroll(passiveListenerOptions).pipe(takeUntil(this.unsubscribe$)).subscribe((event) => {
      if (event.direction === ScrollDirection.LEFT) {
        const dates = this.view.addStartDate();
        if (dates) {
          event.target.scrollLeft += this.view.getDateRangeWidth(dates.start, dates.end);
          if (this.ganttUpper.loadOnScroll.observers) {
            this.ngZone.run(() => this.ganttUpper.loadOnScroll.emit({
              start: dates.start.getUnixTime(),
              end: dates.end.getUnixTime()
            }));
          }
        }
      }
      if (event.direction === ScrollDirection.RIGHT) {
        const dates = this.view.addEndDate();
        if (dates && this.ganttUpper.loadOnScroll.observers) {
          this.ngZone.run(() => this.ganttUpper.loadOnScroll.emit({
            start: dates.start.getUnixTime(),
            end: dates.end.getUnixTime()
          }));
        }
      }
    });
  }
  setupResize() {
    this.dom.getResize().pipe(takeUntil(this.unsubscribe$)).subscribe(() => {
      this.setupScrollClass();
    });
  }
  setupScrollClass() {
    const mainContainer = this.dom.mainContainer;
    const height = mainContainer.offsetHeight;
    const scrollHeight = mainContainer.scrollHeight;
    if (scrollHeight > height) {
      this.elementRef.nativeElement.className = "gantt gantt-scroll";
    } else {
      this.elementRef.nativeElement.className = "gantt";
    }
  }
  scrollToToday() {
    const x = this.view.getTodayXPoint();
    this.dom.scrollMainContainer(x);
  }
  scrollToDate(date) {
    let x;
    if (typeof date === "number") {
      x = this.view.getXPointByDate(new GanttDate(date));
    } else {
      x = this.view.getXPointByDate(date);
    }
    this.dom.scrollMainContainer(x);
  }
};
_NgxGanttRootComponent.ɵfac = function NgxGanttRootComponent_Factory(t) {
  return new (t || _NgxGanttRootComponent)(ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone), ɵɵdirectiveInject(GanttDomService), ɵɵdirectiveInject(GanttDragContainer), ɵɵdirectiveInject(GANTT_UPPER_TOKEN), ɵɵdirectiveInject(GanttPrintService, 8));
};
_NgxGanttRootComponent.ɵcmp = ɵɵdefineComponent({
  type: _NgxGanttRootComponent,
  selectors: [["ngx-gantt-root"]],
  contentQueries: function NgxGanttRootComponent_ContentQueries(rf, ctx, dirIndex) {
    if (rf & 1) {
      ɵɵcontentQuery(dirIndex, _c15, 7);
      ɵɵcontentQuery(dirIndex, _c16, 7);
    }
    if (rf & 2) {
      let _t;
      ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.sideTemplate = _t.first);
      ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.mainTemplate = _t.first);
    }
  },
  viewQuery: function NgxGanttRootComponent_Query(rf, ctx) {
    if (rf & 1) {
      ɵɵviewQuery(GanttDragBackdropComponent, 7, ElementRef);
    }
    if (rf & 2) {
      let _t;
      ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.backdrop = _t.first);
    }
  },
  hostAttrs: [1, "gantt"],
  hostBindings: function NgxGanttRootComponent_HostBindings(rf, ctx) {
    if (rf & 1) {
      ɵɵlistener("resize", function NgxGanttRootComponent_resize_HostBindingHandler() {
        return ctx.onWindowResize();
      }, false, ɵɵresolveWindow);
    }
  },
  inputs: {
    sideWidth: "sideWidth"
  },
  standalone: true,
  features: [ɵɵProvidersFeature([GanttDomService, GanttDragContainer]), ɵɵStandaloneFeature],
  ngContentSelectors: _c17,
  decls: 4,
  vars: 3,
  consts: [["class", "gantt-side", 3, "width", "padding-bottom", 4, "ngIf"], ["class", "gantt-container", 4, "ngIf"], [3, "template", 4, "ngIf"], [1, "gantt-side"], ["cdkScrollable", "", 1, "gantt-side-container"], [3, "ngTemplateOutlet"], [1, "gantt-container"], [1, "gantt-main"], [3, "template"]],
  template: function NgxGanttRootComponent_Template(rf, ctx) {
    if (rf & 1) {
      ɵɵprojectionDef();
      ɵɵtemplate(0, NgxGanttRootComponent_div_0_Template, 3, 5, "div", 0)(1, NgxGanttRootComponent_div_1_Template, 6, 7, "div", 1);
      ɵɵprojection(2);
      ɵɵtemplate(3, NgxGanttRootComponent_gantt_toolbar_3_Template, 1, 1, "gantt-toolbar", 2);
    }
    if (rf & 2) {
      ɵɵproperty("ngIf", ctx.sideTemplate);
      ɵɵadvance();
      ɵɵproperty("ngIf", ctx.mainTemplate);
      ɵɵadvance(2);
      ɵɵproperty("ngIf", ctx.ganttUpper.showToolbar || ctx.ganttUpper.toolbarTemplate);
    }
  },
  dependencies: [NgIf, CdkScrollable, NgTemplateOutlet, GanttCalendarHeaderComponent, GanttCalendarGridComponent, GanttDragBackdropComponent, NgxGanttToolbarComponent],
  encapsulation: 2
});
var NgxGanttRootComponent = _NgxGanttRootComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgxGanttRootComponent, [{
    type: Component,
    args: [{
      selector: "ngx-gantt-root",
      providers: [GanttDomService, GanttDragContainer],
      host: {
        class: "gantt"
      },
      standalone: true,
      imports: [NgIf, CdkScrollable, NgTemplateOutlet, GanttCalendarHeaderComponent, GanttCalendarGridComponent, GanttDragBackdropComponent, NgxGanttToolbarComponent],
      template: '<div class="gantt-side" *ngIf="sideTemplate" [style.width.px]="sideWidth" [style.padding-bottom.px]="horizontalScrollbarHeight">\n  <div class="gantt-side-container" cdkScrollable>\n    <ng-template [ngTemplateOutlet]="sideTemplate"></ng-template>\n  </div>\n</div>\n<div class="gantt-container" *ngIf="mainTemplate">\n  <gantt-calendar-header [style.padding-right.px]="verticalScrollbarWidth"></gantt-calendar-header>\n  <gantt-calendar-grid\n    [style.padding-right.px]="verticalScrollbarWidth"\n    [style.padding-bottom.px]="horizontalScrollbarHeight"\n  ></gantt-calendar-grid>\n  <gantt-drag-backdrop></gantt-drag-backdrop>\n  <div class="gantt-main">\n    <ng-template [ngTemplateOutlet]="mainTemplate"></ng-template>\n  </div>\n</div>\n<ng-content></ng-content>\n<gantt-toolbar *ngIf="ganttUpper.showToolbar || ganttUpper.toolbarTemplate" [template]="ganttUpper.toolbarTemplate"> </gantt-toolbar>\n'
    }]
  }], () => [{
    type: ElementRef
  }, {
    type: NgZone
  }, {
    type: GanttDomService
  }, {
    type: GanttDragContainer
  }, {
    type: GanttUpper,
    decorators: [{
      type: Inject,
      args: [GANTT_UPPER_TOKEN]
    }]
  }, {
    type: GanttPrintService,
    decorators: [{
      type: Optional
    }]
  }], {
    sideWidth: [{
      type: Input
    }],
    sideTemplate: [{
      type: ContentChild,
      args: ["sideTemplate", {
        static: true
      }]
    }],
    mainTemplate: [{
      type: ContentChild,
      args: ["mainTemplate", {
        static: true
      }]
    }],
    backdrop: [{
      type: ViewChild,
      args: [GanttDragBackdropComponent, {
        static: true,
        read: ElementRef
      }]
    }],
    onWindowResize: [{
      type: HostListener,
      args: ["window:resize"]
    }]
  });
})();
var _NgxGanttTableColumnComponent = class _NgxGanttTableColumnComponent {
  set width(width) {
    this.columnWidth = coerceCssPixelValue(width);
  }
  constructor(ganttUpper, elementRef) {
    this.ganttUpper = ganttUpper;
    this.elementRef = elementRef;
  }
  get classList() {
    return this.elementRef.nativeElement.classList;
  }
};
_NgxGanttTableColumnComponent.ɵfac = function NgxGanttTableColumnComponent_Factory(t) {
  return new (t || _NgxGanttTableColumnComponent)(ɵɵdirectiveInject(GANTT_UPPER_TOKEN), ɵɵdirectiveInject(ElementRef));
};
_NgxGanttTableColumnComponent.ɵcmp = ɵɵdefineComponent({
  type: _NgxGanttTableColumnComponent,
  selectors: [["ngx-gantt-column"]],
  contentQueries: function NgxGanttTableColumnComponent_ContentQueries(rf, ctx, dirIndex) {
    if (rf & 1) {
      ɵɵcontentQuery(dirIndex, _c18, 7);
      ɵɵcontentQuery(dirIndex, _c19, 7);
    }
    if (rf & 2) {
      let _t;
      ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.templateRef = _t.first);
      ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.headerTemplateRef = _t.first);
    }
  },
  hostAttrs: [1, "gantt-table-column"],
  inputs: {
    width: "width",
    name: "name",
    showExpandIcon: "showExpandIcon"
  },
  standalone: true,
  features: [ɵɵStandaloneFeature],
  decls: 0,
  vars: 0,
  template: function NgxGanttTableColumnComponent_Template(rf, ctx) {
  },
  encapsulation: 2
});
var NgxGanttTableColumnComponent = _NgxGanttTableColumnComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgxGanttTableColumnComponent, [{
    type: Component,
    args: [{
      selector: "ngx-gantt-column",
      template: "",
      host: {
        class: "gantt-table-column"
      },
      standalone: true
    }]
  }], () => [{
    type: GanttUpper,
    decorators: [{
      type: Inject,
      args: [GANTT_UPPER_TOKEN]
    }]
  }, {
    type: ElementRef
  }], {
    width: [{
      type: Input
    }],
    name: [{
      type: Input
    }],
    showExpandIcon: [{
      type: Input
    }],
    templateRef: [{
      type: ContentChild,
      args: ["cell", {
        static: true
      }]
    }],
    headerTemplateRef: [{
      type: ContentChild,
      args: ["header", {
        static: true
      }]
    }]
  });
})();
var _NgxGanttTableComponent = class _NgxGanttTableComponent {
  constructor() {
    this.draggable = false;
    this.dragDropped = new EventEmitter();
    this.dragStarted = new EventEmitter();
    this.dragEnded = new EventEmitter();
    this.columnChanges = new EventEmitter();
  }
};
_NgxGanttTableComponent.ɵfac = function NgxGanttTableComponent_Factory(t) {
  return new (t || _NgxGanttTableComponent)();
};
_NgxGanttTableComponent.ɵcmp = ɵɵdefineComponent({
  type: _NgxGanttTableComponent,
  selectors: [["ngx-gantt-table"]],
  contentQueries: function NgxGanttTableComponent_ContentQueries(rf, ctx, dirIndex) {
    if (rf & 1) {
      ɵɵcontentQuery(dirIndex, _c20, 7);
      ɵɵcontentQuery(dirIndex, _c21, 7);
      ɵɵcontentQuery(dirIndex, _c22, 7);
      ɵɵcontentQuery(dirIndex, _c23, 7);
    }
    if (rf & 2) {
      let _t;
      ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.rowBeforeTemplate = _t.first);
      ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.rowAfterTemplate = _t.first);
      ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.tableEmptyTemplate = _t.first);
      ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.tableFooterTemplate = _t.first);
    }
  },
  inputs: {
    draggable: "draggable",
    dropEnterPredicate: "dropEnterPredicate"
  },
  outputs: {
    dragDropped: "dragDropped",
    dragStarted: "dragStarted",
    dragEnded: "dragEnded",
    columnChanges: "columnChanges"
  },
  standalone: true,
  features: [ɵɵStandaloneFeature],
  decls: 0,
  vars: 0,
  template: function NgxGanttTableComponent_Template(rf, ctx) {
  },
  encapsulation: 2
});
var NgxGanttTableComponent = _NgxGanttTableComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgxGanttTableComponent, [{
    type: Component,
    args: [{
      selector: "ngx-gantt-table",
      template: "",
      standalone: true
    }]
  }], null, {
    draggable: [{
      type: Input
    }],
    dropEnterPredicate: [{
      type: Input
    }],
    dragDropped: [{
      type: Output
    }],
    dragStarted: [{
      type: Output
    }],
    dragEnded: [{
      type: Output
    }],
    columnChanges: [{
      type: Output
    }],
    rowBeforeTemplate: [{
      type: ContentChild,
      args: ["rowBeforeSlot", {
        static: true
      }]
    }],
    rowAfterTemplate: [{
      type: ContentChild,
      args: ["rowAfterSlot", {
        static: true
      }]
    }],
    tableEmptyTemplate: [{
      type: ContentChild,
      args: ["tableEmpty", {
        static: true
      }]
    }],
    tableFooterTemplate: [{
      type: ContentChild,
      args: ["tableFooter", {
        static: true
      }]
    }]
  });
})();
var _NgxGanttComponent = class _NgxGanttComponent extends GanttUpper {
  set loading(loading) {
    if (loading) {
      if (this.loadingDelay > 0) {
        this.loadingTimer = setTimeout(() => {
          this._loading = loading;
          this.cdr.markForCheck();
        }, this.loadingDelay);
      } else {
        this._loading = loading;
      }
    } else {
      clearTimeout(this.loadingTimer);
      this._loading = loading;
    }
  }
  get loading() {
    return this._loading;
  }
  constructor(elementRef, cdr, ngZone, viewportRuler, config) {
    super(elementRef, cdr, ngZone, config);
    this.viewportRuler = viewportRuler;
    this.maxLevel = 2;
    this.virtualScrollEnabled = true;
    this.loadingDelay = 0;
    this.linkDragStarted = new EventEmitter();
    this.linkDragEnded = new EventEmitter();
    this.lineClick = new EventEmitter();
    this.selectedChange = new EventEmitter();
    this.virtualScrolledIndexChange = new EventEmitter();
    this.flatItems = [];
    this.viewportItems = [];
    this._loading = false;
    this.rangeStart = 0;
    this.rangeEnd = 0;
    this.computeAllRefs = false;
  }
  ngOnInit() {
    super.ngOnInit();
    this.buildFlatItems();
    const onStable$ = this.ngZone.isStable ? from(Promise.resolve()) : this.ngZone.onStable.pipe(take(1));
    this.ngZone.runOutsideAngular(() => {
      onStable$.pipe(takeUntil(this.unsubscribe$)).subscribe(() => {
        this.dragContainer.linkDragStarted.pipe(takeUntil(this.unsubscribe$)).subscribe((event) => {
          this.linkDragStarted.emit(event);
        });
        this.dragContainer.linkDragEnded.pipe(takeUntil(this.unsubscribe$)).subscribe((event) => {
          this.linkDragEnded.emit(event);
        });
      });
    });
    this.view.start$.pipe(skip(1), takeUntil(this.unsubscribe$)).subscribe(() => {
      this.computeTempDataRefs();
    });
    if (!this.virtualScrollEnabled) {
      this.viewportItems = this.flatItems.slice(this.rangeStart, this.rangeEnd);
      this.computeTempDataRefs();
    }
  }
  ngOnChanges(changes) {
    super.ngOnChanges(changes);
    if (!this.firstChange) {
      if (changes.viewType && changes.viewType.currentValue) {
        this.viewportItems = this.flatItems.slice(this.rangeStart, this.rangeEnd);
        this.computeTempDataRefs();
      }
      if (changes.originItems || changes.originGroups) {
        this.buildFlatItems();
        this.viewportItems = this.flatItems.slice(this.rangeStart, this.rangeEnd);
        this.computeTempDataRefs();
      }
    }
  }
  ngAfterViewInit() {
    if (this.virtualScrollEnabled) {
      this.virtualScroll.renderedRangeStream.pipe(takeUntil(this.unsubscribe$)).subscribe((range) => {
        const linksElement = this.elementRef.nativeElement.querySelector(".gantt-links-overlay");
        linksElement.style.top = `${-(this.styles.lineHeight * range.start)}px`;
        this.rangeStart = range.start;
        this.rangeEnd = range.end;
        this.viewportItems = this.flatItems.slice(range.start, range.end);
        this.appendDraggingItemToViewportItems();
        this.computeTempDataRefs();
      });
    }
  }
  ngAfterViewChecked() {
    if (this.virtualScrollEnabled && this.viewportRuler && this.virtualScroll.getRenderedRange().end > 0) {
      const onStable$ = this.ngZone.isStable ? from(Promise.resolve()) : this.ngZone.onStable.pipe(take(1));
      this.ngZone.runOutsideAngular(() => {
        onStable$.pipe(takeUntil(this.unsubscribe$)).subscribe(() => {
          if (!this.ganttRoot.verticalScrollbarWidth) {
            this.ganttRoot.computeScrollBarOffset();
            this.cdr.markForCheck();
          }
        });
      });
    }
  }
  buildFlatItems() {
    const virtualData = [];
    if (this.groups.length) {
      this.groups.forEach((group) => {
        virtualData.push(group);
        if (group.expanded) {
          const items = recursiveItems(group.items);
          virtualData.push(...items);
        }
      });
    }
    if (this.items.length) {
      virtualData.push(...recursiveItems(this.items));
    }
    this.flatItems = [...virtualData];
    this.flatItemsMap = keyBy(this.flatItems, "id");
    if (!this.virtualScrollEnabled) {
      this.rangeStart = 0;
      this.rangeEnd = this.flatItems.length;
    }
  }
  afterExpand() {
    this.buildFlatItems();
    this.viewportItems = this.flatItems.slice(this.rangeStart, this.rangeEnd);
  }
  computeTempDataRefs() {
    const tempItemData = [];
    this.viewportItems.forEach((data) => {
      if (!data.hasOwnProperty("items")) {
        const item = data;
        if (item.links) {
          item.links.forEach((link) => {
            if (this.flatItemsMap[link.link]) {
              tempItemData.push(this.flatItemsMap[link.link]);
            }
          });
        }
        tempItemData.push(data);
      }
    });
    this.computeItemsRefs(...uniqBy(tempItemData, "id"));
    this.flatItems = [...this.flatItems];
    this.viewportItems = [...this.viewportItems];
  }
  appendDraggingItemToViewportItems() {
    if (this.draggingItem) {
      let flatItem = this.viewportItems.find((item) => {
        return item.id === this.draggingItem.id;
      });
      if (!flatItem) {
        flatItem = this.flatItems.find((item) => {
          return item.id === this.draggingItem.id;
        });
        if (flatItem) {
          this.viewportItems.push(flatItem);
        }
      }
    }
  }
  expandChildren(item) {
    if (!item.expanded) {
      item.setExpand(true);
      if (this.async && this.childrenResolve && item.children.length === 0) {
        item.loading = true;
        this.childrenResolve(item.origin).pipe(take(1), finalize(() => {
          item.loading = false;
          this.afterExpand();
          this.expandChange.emit(item);
          this.cdr.detectChanges();
        })).subscribe((items) => {
          item.addChildren(items);
          this.computeItemsRefs(...item.children);
        });
      } else {
        this.computeItemsRefs(...item.children);
        this.afterExpand();
        this.expandChange.emit(item);
      }
    } else {
      item.setExpand(false);
      this.afterExpand();
      this.expandChange.emit(item);
    }
  }
  selectItem(selectEvent) {
    if (!this.selectable) {
      return;
    }
    const {
      event,
      selectedValue
    } = selectEvent;
    this.selectionModel.toggle(selectedValue.id);
    const selectedIds = this.selectionModel.selected;
    if (this.multiple) {
      const _selectedValue = this.getGanttItems(selectedIds).map((item) => item.origin);
      this.selectedChange.emit({
        event,
        current: selectedValue,
        selectedValue: _selectedValue
      });
    } else {
      const _selectedValue = this.getGanttItem(selectedIds[0])?.origin;
      this.selectedChange.emit({
        event,
        current: selectedValue,
        selectedValue: _selectedValue
      });
    }
  }
  scrollToToday() {
    this.ganttRoot.scrollToToday();
  }
  scrollToDate(date) {
    this.ganttRoot.scrollToDate(date);
  }
  scrolledIndexChange(index) {
    this.virtualScrolledIndexChange.emit({
      index,
      renderedRange: {
        start: this.rangeStart,
        end: this.rangeEnd
      },
      count: this.flatItems.length
    });
  }
  expandGroups(expanded) {
    this.groups.forEach((group) => {
      group.setExpand(expanded);
    });
    this.afterExpand();
    this.expandChange.next(null);
    this.cdr.detectChanges();
  }
  expandGroup(group) {
    group.setExpand(!group.expanded);
    this.afterExpand();
    this.expandChange.emit();
    this.cdr.detectChanges();
  }
  itemDragStarted(event) {
    this.table.dragStarted.emit(event);
    this.draggingItem = event.source;
  }
  itemDragEnded(event) {
    this.table.dragEnded.emit(event);
    this.draggingItem = null;
  }
};
_NgxGanttComponent.ɵfac = function NgxGanttComponent_Factory(t) {
  return new (t || _NgxGanttComponent)(ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(NgZone), ɵɵdirectiveInject(ViewportRuler), ɵɵdirectiveInject(GANTT_GLOBAL_CONFIG));
};
_NgxGanttComponent.ɵcmp = ɵɵdefineComponent({
  type: _NgxGanttComponent,
  selectors: [["ngx-gantt"]],
  contentQueries: function NgxGanttComponent_ContentQueries(rf, ctx, dirIndex) {
    if (rf & 1) {
      ɵɵcontentQuery(dirIndex, NgxGanttTableComponent, 5);
      ɵɵcontentQuery(dirIndex, _c22, 7);
      ɵɵcontentQuery(dirIndex, _c24, 7);
      ɵɵcontentQuery(dirIndex, NgxGanttTableColumnComponent, 5);
    }
    if (rf & 2) {
      let _t;
      ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.table = _t.first);
      ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.tableEmptyTemplate = _t.first);
      ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.footerTemplate = _t.first);
      ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.columns = _t);
    }
  },
  viewQuery: function NgxGanttComponent_Query(rf, ctx) {
    if (rf & 1) {
      ɵɵviewQuery(_c25, 5);
      ɵɵviewQuery(CdkVirtualScrollViewport, 5);
    }
    if (rf & 2) {
      let _t;
      ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.ganttRoot = _t.first);
      ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.virtualScroll = _t.first);
    }
  },
  inputs: {
    maxLevel: "maxLevel",
    async: "async",
    childrenResolve: "childrenResolve",
    linkable: "linkable",
    loading: "loading",
    virtualScrollEnabled: "virtualScrollEnabled",
    loadingDelay: "loadingDelay"
  },
  outputs: {
    linkDragStarted: "linkDragStarted",
    linkDragEnded: "linkDragEnded",
    lineClick: "lineClick",
    selectedChange: "selectedChange",
    virtualScrolledIndexChange: "virtualScrolledIndexChange"
  },
  standalone: true,
  features: [ɵɵProvidersFeature([{
    provide: GANTT_UPPER_TOKEN,
    useExisting: _NgxGanttComponent
  }, {
    provide: GANTT_ABSTRACT_TOKEN,
    useExisting: forwardRef(() => _NgxGanttComponent)
  }]), ɵɵInheritDefinitionFeature, ɵɵNgOnChangesFeature, ɵɵStandaloneFeature],
  decls: 26,
  vars: 56,
  consts: [["ganttRoot", ""], [1, "gantt-header"], [3, "columns"], ["tableHeader", ""], [1, "gantt-container-header"], [4, "ngIf"], [1, "gantt-virtual-scroll-viewport", 3, "ngClass", "itemSize", "minBufferPx", "maxBufferPx", "scrolledIndexChange"], [4, "cdkVirtualFor", "cdkVirtualForOf", "cdkVirtualForTrackBy"], [1, "gantt-side"], [1, "gantt-side-container"], [1, "gantt-table"], [3, "flatItems", "viewportItems", "columns", "groupTemplate", "emptyTemplate", "rowBeforeTemplate", "rowAfterTemplate", "draggable", "dropEnterPredicate", "dragDropped", "dragStarted", "dragEnded", "itemClick"], [1, "gantt-container"], [1, "gantt-main"], [3, "flatItems", "viewportItems", "groupHeaderTemplate", "itemTemplate", "barTemplate", "rangeTemplate", "baselineTemplate", "barClick", "lineClick"], [1, "gantt-scrollbar"], [1, "gantt-table-scrollbar"], [1, "gantt-main-scrollbar"], [1, "h-100"], [1, "gantt-footer"], ["class", "gantt-table-footer", 3, "width", 4, "ngIf"], ["class", "gantt-container-footer", 4, "ngIf"], [1, "gantt-table-footer"], [3, "ngTemplateOutlet", "ngTemplateOutletContext"], [1, "gantt-container-footer"], [3, "ngTemplateOutlet"]],
  template: function NgxGanttComponent_Template(rf, ctx) {
    if (rf & 1) {
      ɵɵelementStart(0, "ngx-gantt-root", null, 0)(2, "div", 1);
      ɵɵelement(3, "gantt-table-header", 2, 3);
      ɵɵelementStart(5, "div", 4);
      ɵɵelement(6, "gantt-calendar-header");
      ɵɵelementEnd()();
      ɵɵtemplate(7, NgxGanttComponent_gantt_loader_7_Template, 1, 0, "gantt-loader", 5);
      ɵɵelementStart(8, "cdk-virtual-scroll-viewport", 6);
      ɵɵlistener("scrolledIndexChange", function NgxGanttComponent_Template_cdk_virtual_scroll_viewport_scrolledIndexChange_8_listener($event) {
        return ctx.scrolledIndexChange($event);
      });
      ɵɵtemplate(9, NgxGanttComponent_ng_container_9_Template, 1, 0, "ng-container", 7);
      ɵɵelementStart(10, "div", 8)(11, "div", 9)(12, "div", 10)(13, "gantt-table-body", 11);
      ɵɵlistener("dragDropped", function NgxGanttComponent_Template_gantt_table_body_dragDropped_13_listener($event) {
        return ctx.table.dragDropped.emit($event);
      })("dragStarted", function NgxGanttComponent_Template_gantt_table_body_dragStarted_13_listener($event) {
        return ctx.itemDragStarted($event);
      })("dragEnded", function NgxGanttComponent_Template_gantt_table_body_dragEnded_13_listener($event) {
        return ctx.itemDragEnded($event);
      })("itemClick", function NgxGanttComponent_Template_gantt_table_body_itemClick_13_listener($event) {
        return ctx.selectItem($event);
      });
      ɵɵelementEnd()()()();
      ɵɵelementStart(14, "div", 12);
      ɵɵelement(15, "gantt-calendar-grid");
      ɵɵelementStart(16, "div", 13)(17, "gantt-main", 14);
      ɵɵlistener("barClick", function NgxGanttComponent_Template_gantt_main_barClick_17_listener($event) {
        return ctx.barClick.emit($event);
      })("lineClick", function NgxGanttComponent_Template_gantt_main_lineClick_17_listener($event) {
        return ctx.lineClick.emit($event);
      });
      ɵɵelementEnd()()()();
      ɵɵelement(18, "gantt-drag-backdrop");
      ɵɵelementStart(19, "div", 15);
      ɵɵelement(20, "div", 16);
      ɵɵelementStart(21, "div", 17);
      ɵɵelement(22, "div", 18);
      ɵɵelementEnd()();
      ɵɵelementStart(23, "div", 19);
      ɵɵtemplate(24, NgxGanttComponent_div_24_Template, 2, 6, "div", 20)(25, NgxGanttComponent_div_25_Template, 2, 1, "div", 21);
      ɵɵelementEnd()();
    }
    if (rf & 2) {
      const _r0 = ɵɵreference(1);
      const _r1 = ɵɵreference(4);
      ɵɵadvance(3);
      ɵɵproperty("columns", ctx.columns);
      ɵɵadvance(3);
      ɵɵstyleProp("padding-right", _r0.verticalScrollbarWidth, "px");
      ɵɵadvance();
      ɵɵproperty("ngIf", ctx.loading);
      ɵɵadvance();
      ɵɵproperty("ngClass", ɵɵpureFunction3(52, _c27, !ctx.virtualScrollEnabled, ctx.virtualScrollEnabled, (ctx.table == null ? null : ctx.table.tableFooterTemplate) || ctx.footerTemplate))("itemSize", ctx.styles.lineHeight)("minBufferPx", ctx.styles.lineHeight * 10)("maxBufferPx", ctx.styles.lineHeight * 20);
      ɵɵadvance();
      ɵɵproperty("cdkVirtualForOf", ctx.flatItems)("cdkVirtualForTrackBy", ctx.trackBy);
      ɵɵadvance();
      ɵɵstyleProp("width", _r1.tableWidth + 1, "px")("padding-bottom", _r0.horizontalScrollbarHeight, "px");
      ɵɵadvance(3);
      ɵɵproperty("flatItems", ctx.flatItems)("viewportItems", ctx.viewportItems)("columns", ctx.columns)("groupTemplate", ctx.groupTemplate)("emptyTemplate", ctx.table.tableEmptyTemplate || ctx.tableEmptyTemplate)("rowBeforeTemplate", ctx.table == null ? null : ctx.table.rowBeforeTemplate)("rowAfterTemplate", ctx.table == null ? null : ctx.table.rowAfterTemplate)("draggable", ctx.table.draggable)("dropEnterPredicate", ctx.table.dropEnterPredicate);
      ɵɵadvance(2);
      ɵɵstyleProp("padding-right", _r0.verticalScrollbarWidth, "px")("padding-bottom", _r0.horizontalScrollbarHeight, "px");
      ɵɵadvance(2);
      ɵɵproperty("flatItems", ctx.flatItems)("viewportItems", ctx.viewportItems)("groupHeaderTemplate", ctx.groupHeaderTemplate)("itemTemplate", ctx.itemTemplate)("barTemplate", ctx.barTemplate)("rangeTemplate", ctx.rangeTemplate)("baselineTemplate", ctx.baselineTemplate);
      ɵɵadvance();
      ɵɵstyleProp("left", _r1.tableWidth + 1, "px");
      ɵɵadvance();
      ɵɵstyleProp("height", _r0.horizontalScrollbarHeight + 1, "px")("right", _r0.verticalScrollbarWidth, "px");
      ɵɵadvance();
      ɵɵstyleProp("width", _r1.tableWidth, "px");
      ɵɵclassProp("with-scrollbar", _r0.horizontalScrollbarHeight);
      ɵɵadvance(2);
      ɵɵstyleProp("width", ctx.view.width, "px");
      ɵɵadvance();
      ɵɵstyleProp("right", _r0.verticalScrollbarWidth, "px")("bottom", _r0.horizontalScrollbarHeight, "px");
      ɵɵadvance();
      ɵɵproperty("ngIf", ctx.table == null ? null : ctx.table.tableFooterTemplate);
      ɵɵadvance();
      ɵɵproperty("ngIf", ctx.footerTemplate);
    }
  },
  dependencies: [NgxGanttRootComponent, GanttTableHeaderComponent, GanttCalendarHeaderComponent, NgIf, GanttLoaderComponent, CdkVirtualScrollViewport, CdkFixedSizeVirtualScroll, NgClass, CdkVirtualForOf, GanttTableBodyComponent, GanttCalendarGridComponent, GanttMainComponent, GanttDragBackdropComponent, NgTemplateOutlet],
  encapsulation: 2,
  changeDetection: 0
});
var NgxGanttComponent = _NgxGanttComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgxGanttComponent, [{
    type: Component,
    args: [{
      selector: "ngx-gantt",
      changeDetection: ChangeDetectionStrategy.OnPush,
      providers: [{
        provide: GANTT_UPPER_TOKEN,
        useExisting: NgxGanttComponent
      }, {
        provide: GANTT_ABSTRACT_TOKEN,
        useExisting: forwardRef(() => NgxGanttComponent)
      }],
      standalone: true,
      imports: [NgxGanttRootComponent, GanttTableHeaderComponent, GanttCalendarHeaderComponent, NgIf, GanttLoaderComponent, CdkVirtualScrollViewport, CdkFixedSizeVirtualScroll, NgClass, CdkVirtualForOf, GanttTableBodyComponent, GanttCalendarGridComponent, GanttMainComponent, GanttDragBackdropComponent, NgTemplateOutlet],
      template: `<ngx-gantt-root #ganttRoot>
  <div class="gantt-header">
    <gantt-table-header #tableHeader [columns]="columns"></gantt-table-header>
    <div class="gantt-container-header">
      <gantt-calendar-header [style.padding-right.px]="ganttRoot.verticalScrollbarWidth"></gantt-calendar-header>
    </div>
  </div>
  <gantt-loader *ngIf="loading"></gantt-loader>

  <cdk-virtual-scroll-viewport
    class="gantt-virtual-scroll-viewport"
    [ngClass]="{
      'gantt-normal-viewport': !virtualScrollEnabled,
      'gantt-scroll-container': virtualScrollEnabled,
      'with-footer': table?.tableFooterTemplate || footerTemplate
    }"
    [itemSize]="styles.lineHeight"
    [minBufferPx]="styles.lineHeight * 10"
    [maxBufferPx]="styles.lineHeight * 20"
    (scrolledIndexChange)="scrolledIndexChange($event)"
  >
    <ng-container *cdkVirtualFor="let item of flatItems; trackBy: trackBy"></ng-container>
    <div class="gantt-side" [style.width.px]="tableHeader.tableWidth + 1" [style.padding-bottom.px]="ganttRoot.horizontalScrollbarHeight">
      <div class="gantt-side-container">
        <div class="gantt-table">
          <gantt-table-body
            [flatItems]="flatItems"
            [viewportItems]="viewportItems"
            [columns]="columns"
            [groupTemplate]="groupTemplate"
            [emptyTemplate]="table.tableEmptyTemplate || tableEmptyTemplate"
            [rowBeforeTemplate]="table?.rowBeforeTemplate"
            [rowAfterTemplate]="table?.rowAfterTemplate"
            [draggable]="table.draggable"
            [dropEnterPredicate]="table.dropEnterPredicate"
            (dragDropped)="table.dragDropped.emit($event)"
            (dragStarted)="itemDragStarted($event)"
            (dragEnded)="itemDragEnded($event)"
            (itemClick)="selectItem($event)"
          >
          </gantt-table-body>
        </div>
      </div>
    </div>
    <div class="gantt-container">
      <gantt-calendar-grid
        [style.padding-right.px]="ganttRoot.verticalScrollbarWidth"
        [style.padding-bottom.px]="ganttRoot.horizontalScrollbarHeight"
      ></gantt-calendar-grid>
      <div class="gantt-main">
        <gantt-main
          [flatItems]="flatItems"
          [viewportItems]="viewportItems"
          [groupHeaderTemplate]="groupHeaderTemplate"
          [itemTemplate]="itemTemplate"
          [barTemplate]="barTemplate"
          [rangeTemplate]="rangeTemplate"
          [baselineTemplate]="baselineTemplate"
          (barClick)="barClick.emit($event)"
          (lineClick)="lineClick.emit($event)"
        >
        </gantt-main>
      </div>
    </div>
  </cdk-virtual-scroll-viewport>

  <gantt-drag-backdrop [style.left.px]="tableHeader.tableWidth + 1"></gantt-drag-backdrop>

  <div
    class="gantt-scrollbar"
    [style.height.px]="ganttRoot.horizontalScrollbarHeight + 1"
    [style.right.px]="ganttRoot.verticalScrollbarWidth"
  >
    <div
      [style.width.px]="tableHeader.tableWidth"
      class="gantt-table-scrollbar"
      [class.with-scrollbar]="ganttRoot.horizontalScrollbarHeight"
    ></div>
    <div class="gantt-main-scrollbar">
      <div class="h-100" [style.width.px]="view.width"></div>
    </div>
  </div>

  <div class="gantt-footer" [style.right.px]="ganttRoot.verticalScrollbarWidth" [style.bottom.px]="ganttRoot.horizontalScrollbarHeight">
    <div class="gantt-table-footer" [style.width.px]="tableHeader.tableWidth + 1" *ngIf="table?.tableFooterTemplate">
      <ng-template [ngTemplateOutlet]="table?.tableFooterTemplate" [ngTemplateOutletContext]="{ columns: columns }"> </ng-template>
    </div>
    <div class="gantt-container-footer" *ngIf="footerTemplate">
      <ng-template [ngTemplateOutlet]="footerTemplate"> </ng-template>
    </div>
  </div>
</ngx-gantt-root>
`
    }]
  }], () => [{
    type: ElementRef
  }, {
    type: ChangeDetectorRef
  }, {
    type: NgZone
  }, {
    type: ViewportRuler
  }, {
    type: void 0,
    decorators: [{
      type: Inject,
      args: [GANTT_GLOBAL_CONFIG]
    }]
  }], {
    maxLevel: [{
      type: Input
    }],
    async: [{
      type: Input
    }],
    childrenResolve: [{
      type: Input
    }],
    linkable: [{
      type: Input
    }],
    loading: [{
      type: Input
    }],
    virtualScrollEnabled: [{
      type: Input
    }],
    loadingDelay: [{
      type: Input
    }],
    linkDragStarted: [{
      type: Output
    }],
    linkDragEnded: [{
      type: Output
    }],
    lineClick: [{
      type: Output
    }],
    selectedChange: [{
      type: Output
    }],
    virtualScrolledIndexChange: [{
      type: Output
    }],
    table: [{
      type: ContentChild,
      args: [NgxGanttTableComponent]
    }],
    columns: [{
      type: ContentChildren,
      args: [NgxGanttTableColumnComponent, {
        descendants: true
      }]
    }],
    tableEmptyTemplate: [{
      type: ContentChild,
      args: ["tableEmpty", {
        static: true
      }]
    }],
    ganttRoot: [{
      type: ViewChild,
      args: ["ganttRoot"]
    }],
    footerTemplate: [{
      type: ContentChild,
      args: ["footer", {
        static: true
      }]
    }],
    virtualScroll: [{
      type: ViewChild,
      args: [CdkVirtualScrollViewport]
    }]
  });
})();
var _NgxGanttModule = class _NgxGanttModule {
  constructor(ganttGlobalConfig) {
    setDefaultOptions2({
      locale: ganttGlobalConfig?.dateOptions?.locale,
      weekStartsOn: ganttGlobalConfig?.dateOptions?.weekStartsOn || 1
    });
  }
};
_NgxGanttModule.ɵfac = function NgxGanttModule_Factory(t) {
  return new (t || _NgxGanttModule)(ɵɵinject(GANTT_GLOBAL_CONFIG, 8));
};
_NgxGanttModule.ɵmod = ɵɵdefineNgModule({
  type: _NgxGanttModule,
  imports: [CommonModule, DragDropModule, ScrollingModule, NgxGanttComponent, NgxGanttTableComponent, NgxGanttTableColumnComponent, GanttTableHeaderComponent, GanttTableBodyComponent, GanttMainComponent, GanttCalendarHeaderComponent, GanttCalendarGridComponent, GanttLinksComponent, GanttLoaderComponent, NgxGanttBarComponent, GanttIconComponent, GanttDragBackdropComponent, NgxGanttRangeComponent, NgxGanttRootComponent, NgxGanttBaselineComponent, NgxGanttToolbarComponent, IsGanttRangeItemPipe, IsGanttBarItemPipe, IsGanttCustomItemPipe],
  exports: [NgxGanttComponent, NgxGanttTableComponent, NgxGanttTableColumnComponent, NgxGanttRootComponent, NgxGanttBarComponent, NgxGanttRangeComponent, NgxGanttBaselineComponent, NgxGanttToolbarComponent, GanttCalendarHeaderComponent, GanttCalendarGridComponent, GanttDragBackdropComponent]
});
_NgxGanttModule.ɵinj = ɵɵdefineInjector({
  providers: [CdkVirtualScrollViewport, {
    provide: GANTT_GLOBAL_CONFIG,
    useValue: defaultConfig
  }],
  imports: [CommonModule, DragDropModule, ScrollingModule, NgxGanttComponent]
});
var NgxGanttModule = _NgxGanttModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgxGanttModule, [{
    type: NgModule,
    args: [{
      imports: [CommonModule, DragDropModule, ScrollingModule, NgxGanttComponent, NgxGanttTableComponent, NgxGanttTableColumnComponent, GanttTableHeaderComponent, GanttTableBodyComponent, GanttMainComponent, GanttCalendarHeaderComponent, GanttCalendarGridComponent, GanttLinksComponent, GanttLoaderComponent, NgxGanttBarComponent, GanttIconComponent, GanttDragBackdropComponent, NgxGanttRangeComponent, NgxGanttRootComponent, NgxGanttBaselineComponent, NgxGanttToolbarComponent, IsGanttRangeItemPipe, IsGanttBarItemPipe, IsGanttCustomItemPipe],
      exports: [NgxGanttComponent, NgxGanttTableComponent, NgxGanttTableColumnComponent, NgxGanttRootComponent, NgxGanttBarComponent, NgxGanttRangeComponent, NgxGanttBaselineComponent, NgxGanttToolbarComponent, GanttCalendarHeaderComponent, GanttCalendarGridComponent, GanttDragBackdropComponent],
      providers: [CdkVirtualScrollViewport, {
        provide: GANTT_GLOBAL_CONFIG,
        useValue: defaultConfig
      }]
    }]
  }], () => [{
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [GANTT_GLOBAL_CONFIG]
    }]
  }], null);
})();
export {
  GANTT_GLOBAL_CONFIG,
  GANTT_UPPER_TOKEN,
  GanttBarClickEvent,
  GanttBaselineItemInternal,
  GanttCalendarGridComponent,
  GanttCalendarHeaderComponent,
  GanttDate,
  GanttDatePoint,
  GanttDragBackdropComponent,
  GanttDragEvent,
  GanttGroupInternal,
  GanttItemInternal,
  GanttItemType,
  GanttItemUpper,
  GanttLineClickEvent,
  GanttLinkDragEvent,
  GanttLinkLineType,
  GanttLinkType,
  GanttLoadOnScrollEvent,
  GanttLoaderComponent,
  GanttPrintService,
  GanttSelectedEvent,
  GanttTableDragDroppedEvent,
  GanttTableDragEndedEvent,
  GanttTableDragEnterPredicateContext,
  GanttTableDragStartedEvent,
  GanttTableEvent,
  GanttUpper,
  GanttView,
  GanttViewType,
  GanttVirtualScrolledIndexChangeEvent,
  IsGanttBarItemPipe,
  IsGanttCustomItemPipe,
  IsGanttRangeItemPipe,
  LinkColors,
  NgxGanttBarComponent,
  NgxGanttBaselineComponent,
  NgxGanttComponent,
  NgxGanttModule,
  NgxGanttRangeComponent,
  NgxGanttRootComponent,
  NgxGanttTableColumnComponent,
  NgxGanttTableComponent,
  NgxGanttToolbarComponent,
  addDays,
  addHours,
  addMinutes,
  addMonths,
  addQuarters,
  addSeconds,
  addWeeks,
  addYears,
  defaultConfig,
  differenceInCalendarDays,
  differenceInCalendarQuarters,
  differenceInDays,
  differenceInMinutes,
  eachDayOfInterval,
  eachHourOfInterval,
  eachMonthOfInterval,
  eachWeekOfInterval,
  endOfDay,
  endOfHour,
  endOfMinute,
  endOfMonth,
  endOfQuarter,
  endOfWeek,
  endOfYear,
  format,
  fromUnixTime,
  ganttViews,
  getDaysInMonth,
  getUnixTime,
  getWeek,
  isToday,
  isWeekend,
  primaryDatePointTop,
  registerView,
  secondaryDatePointTop,
  setDate,
  startOfDay,
  startOfHour,
  startOfMinute,
  startOfMonth,
  startOfQuarter,
  startOfWeek,
  startOfYear
};
//# sourceMappingURL=@worktile_gantt.js.map
