import { Component, OnInit, OnDestroy, signal } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css'
})
export class HeroComponent implements OnInit, OnDestroy {
  roles = ['Frontend Developer', 'Angular Expert', 'UI/UX Enthusiast', 'Problem Solver'];
  currentRole = signal('');

  private roleIndex = 0;
  private charIndex = 0;
  private isDeleting = false;
  private timer: ReturnType<typeof setTimeout> | null = null;

  ngOnInit() { this.type(); }
  ngOnDestroy() { if (this.timer) clearTimeout(this.timer); }

  private type() {
    const current = this.roles[this.roleIndex];
    if (this.isDeleting) {
      this.currentRole.set(current.substring(0, this.charIndex - 1));
      this.charIndex--;
    } else {
      this.currentRole.set(current.substring(0, this.charIndex + 1));
      this.charIndex++;
    }
    let speed = this.isDeleting ? 45 : 95;
    if (!this.isDeleting && this.charIndex === current.length) {
      speed = 2200; this.isDeleting = true;
    } else if (this.isDeleting && this.charIndex === 0) {
      this.isDeleting = false;
      this.roleIndex = (this.roleIndex + 1) % this.roles.length;
      speed = 350;
    }
    this.timer = setTimeout(() => this.type(), speed);
  }

  scrollTo(id: string) {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  }
}
