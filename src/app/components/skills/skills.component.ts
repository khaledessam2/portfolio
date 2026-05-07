import { Component, signal } from '@angular/core';
import { ScrollAnimateDirective } from '../../directives/scroll-animate.directive';

interface Skill { name: string; level: number; color: string; icon: string; }

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [ScrollAnimateDirective],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.css'
})
export class SkillsComponent {
  activeTab = signal<'core' | 'styling' | 'tooling'>('core');

  tabs = [
    { id: 'core',    label: '🅰️ Angular & Core' },
    { id: 'styling', label: '🎨 Styling & UI'   },
    { id: 'tooling', label: '🛠️ Tooling'         }
  ] as const;

  skills: Record<string, Skill[]> = {
    core: [
      { name: 'Angular',      level: 95, color: '#dd0031', icon: '🅰️' },
      { name: 'TypeScript',   level: 92, color: '#3178c6', icon: '📘' },
      { name: 'JavaScript',   level: 93, color: '#f7df1e', icon: '🟨' },
      { name: 'RxJS',         level: 88, color: '#b7178c', icon: '🔄' },
      { name: 'NgRx',         level: 82, color: '#ba2bd2', icon: '🗃️' },
      { name: 'HTML / CSS',   level: 95, color: '#e34c26', icon: '🌐' }
    ],
    styling: [
      { name: 'Tailwind CSS', level: 92, color: '#38bdf8', icon: '🎨' },
      { name: 'SCSS / Sass',  level: 90, color: '#cf649a', icon: '💅' },
      { name: 'Angular Material', level: 85, color: '#dd0031', icon: '📐' },
      { name: 'CSS Animations', level: 88, color: '#6366f1', icon: '✨' },
      { name: 'Responsive Design', level: 93, color: '#06b6d4', icon: '📱' },
      { name: 'Figma',        level: 78, color: '#f24e1e', icon: '🖼️' }
    ],
    tooling: [
      { name: 'Git / GitHub', level: 92, color: '#f05032', icon: '🐙' },
      { name: 'VS Code',      level: 95, color: '#007acc', icon: '💻' },
      { name: 'Angular CLI',  level: 95, color: '#dd0031', icon: '⚡' },
      { name: 'Webpack / Vite', level: 80, color: '#646cff', icon: '📦' },
      { name: 'Jest / Karma', level: 82, color: '#c21325', icon: '🃏' },
      { name: 'REST APIs',    level: 88, color: '#10b981', icon: '🔗' }
    ]
  };

  get currentSkills(): Skill[] { return this.skills[this.activeTab()]; }

  setTab(tab: string) {
    this.activeTab.set(tab as 'core' | 'styling' | 'tooling');
  }
}
