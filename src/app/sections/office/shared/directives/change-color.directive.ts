import { Directive, ElementRef, HostBinding, inject, Inject, InjectionToken, Input, OnChanges, OnInit, Renderer2 } from "@angular/core";

@Directive({
    selector: "h1[changeColor]",
})
export class ChangeColorDirective {
    color = inject(COLOR_TOKEN);

    constructor(
        private elementRef: ElementRef,
        private render: Renderer2,
    ) {
        this.render.setStyle(this.elementRef.nativeElement, 'color', this.color);
    }
}

export const COLOR_TOKEN = new InjectionToken<string>('COLOR_TOKEN');
