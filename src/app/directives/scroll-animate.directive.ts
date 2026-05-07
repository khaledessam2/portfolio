import { Directive, ElementRef, Input, OnInit, OnDestroy } from '@angular/core';

@Directive({ selector: '[scrollAnimate]', standalone: true })
export class ScrollAnimateDirective implements OnInit, OnDestroy {
  @Input() scrollAnimate: 'fade-up' | 'fade-left' | 'fade-right' | 'scale' | 'fade' = 'fade-up';
  @Input() animDelay = 0;

  private observer!: IntersectionObserver;

  constructor(private el: ElementRef<HTMLElement>) {}

  ngOnInit() {
    const el = this.el.nativeElement;
    el.style.opacity = '0';
    el.style.transition = `opacity 0.65s ease ${this.animDelay}ms, transform 0.65s ease ${this.animDelay}ms`;

    const transforms: Record<string, string> = {
      'fade-up': 'translateY(40px)',
      'fade-left': 'translateX(-40px)',
      'fade-right': 'translateX(40px)',
      'scale': 'scale(0.88)',
      'fade': 'none'
    };
    el.style.transform = transforms[this.scrollAnimate] ?? 'translateY(40px)';

    this.observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.style.opacity = '1';
        el.style.transform = 'none';
        this.observer.unobserve(el);
      }
    }, { threshold: 0.12 });

    this.observer.observe(el);
  }

  ngOnDestroy() { this.observer?.disconnect(); }
}
