import { Component, OnInit, ElementRef, QueryList, ViewChildren } from '@angular/core';
import { ScrollAnimateDirective } from '../../directives/scroll-animate.directive';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [ScrollAnimateDirective],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent implements OnInit {
  stats = [
    { value: 5, suffix: '+', label: 'Years Experience' },
    { value: 60, suffix: '+', label: 'Projects Delivered' },
    { value: 30, suffix: '+', label: 'Happy Clients' },
    { value: 10, suffix: 'k+', label: 'GitHub Stars' }
  ];

  displayValues = [0, 0, 0, 0];
  animationStarted = false;

  @ViewChildren('statEl') statEls!: QueryList<ElementRef>;

  ngOnInit() {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !this.animationStarted) {
        this.animationStarted = true;
        this.animateCounters();
        observer.disconnect();
      }
    }, { threshold: 0.4 });

    setTimeout(() => {
      const el = document.querySelector('#about .stats-grid');
      if (el) observer.observe(el);
    }, 100);
  }

  private animateCounters() {
    this.stats.forEach((stat, i) => {
      const duration = 1800;
      const start = performance.now();
      const animate = (now: number) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        this.displayValues[i] = Math.floor(eased * stat.value);
        if (progress < 1) requestAnimationFrame(animate);
        else this.displayValues[i] = stat.value;
      };
      requestAnimationFrame(animate);
    });
  }
}
