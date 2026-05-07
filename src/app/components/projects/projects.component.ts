import { Component, signal, computed } from '@angular/core';
import { ScrollAnimateDirective } from '../../directives/scroll-animate.directive';

interface Project {
  title: string; desc: string; tags: string[];
  category: string; color1: string; color2: string;
  emoji: string; github: string; live: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [ScrollAnimateDirective],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css'
})
export class ProjectsComponent {
  readonly perPage = 6;
  activeFilter = signal('all');
  currentPage = signal(1);

  filters = [
    { id: 'all',        label: 'All' },
    { id: 'angular',    label: '🅰️ Angular' },
    { id: 'javascript', label: '🟨 JavaScript' },
    { id: 'html-css',   label: '🌐 HTML & CSS' }
  ];

  allProjects: Project[] = [
    {
      title: 'Hexa Shop',
      desc: 'A fully responsive e-commerce platform with product listings, cart, and a clean modern UI.',
      tags: ['HTML', 'CSS', 'JavaScript'], category: 'html-css',
      color1: '#f59e0b', color2: '#ef4444', emoji: '🛒',
      github: 'https://github.com/khaledessam2',
      live: 'https://hexa-shop-ecommerce-uwdw.vercel.app/'
    },
    {
      title: 'UniSmart',
      desc: 'University course registration system — graduation project. Browse, enroll, and manage academic courses.',
      tags: ['Angular', 'TypeScript', 'REST APIs'], category: 'angular',
      color1: '#6366f1', color2: '#8b5cf6', emoji: '🎓',
      github: 'https://github.com/khaledessam2',
      live: 'https://gradution-project-liart.vercel.app'
    },
    {
      title: 'Gemini ChatBot',
      desc: 'AI-powered chat interface integrated with Google Gemini API. Ask anything and get smart responses.',
      tags: ['Angular', 'TypeScript', 'Gemini API'], category: 'angular',
      color1: '#06b6d4', color2: '#6366f1', emoji: '🤖',
      github: 'https://github.com/khaledessam2',
      live: 'https://chat-bot-with-java-script-using-gem.vercel.app/'
    },
    {
      title: 'Tic Tac Toe AI',
      desc: 'Classic Tic Tac Toe game with an unbeatable AI opponent powered by the Minimax algorithm.',
      tags: ['JavaScript', 'Minimax AI', 'CSS'], category: 'javascript',
      color1: '#10b981', color2: '#06b6d4', emoji: '🎮',
      github: 'https://github.com/khaledessam2',
      live: 'https://tic-tac-toe-using-min-max-algorithm.vercel.app/'
    },
    {
      title: 'Video Tracker',
      desc: 'Angular app to track and manage your video watch list with progress, notes, and filtering.',
      tags: ['Angular', 'TypeScript', 'RxJS'], category: 'angular',
      color1: '#ef4444', color2: '#f97316', emoji: '🎬',
      github: 'https://github.com/khaledessam2',
      live: 'https://video-tracker-angular-r3wz.vercel.app/'
    },
    {
      title: 'Login Animate',
      desc: 'Beautifully animated login & registration UI built with Angular — smooth transitions and modern design.',
      tags: ['Angular', 'TypeScript', 'CSS Animations'], category: 'angular',
      color1: '#8b5cf6', color2: '#ec4899', emoji: '✨',
      github: 'https://github.com/khaledessam2',
      live: 'https://login-animate-xi.vercel.app/'
    },
    {
      title: 'Quiz App',
      desc: 'Interactive quiz application with multiple categories, score tracking, and a results summary screen.',
      tags: ['JavaScript', 'HTML', 'CSS'], category: 'javascript',
      color1: '#f59e0b', color2: '#10b981', emoji: '🧠',
      github: 'https://github.com/khaledessam2',
      live: 'https://create-quiz-app-ten.vercel.app/'
    },
    {
      title: 'Typing Speed Test',
      desc: 'Test and improve your typing speed and accuracy with real-time WPM tracking and difficulty levels.',
      tags: ['JavaScript', 'HTML', 'CSS'], category: 'javascript',
      color1: '#6366f1', color2: '#06b6d4', emoji: '⌨️',
      github: 'https://github.com/khaledessam2',
      live: 'https://typing-speed-test-game-nu.vercel.app/'
    },
    {
      title: 'Fertilizers System',
      desc: 'Arabic RTL management system for tracking agricultural fertilizers and materials inventory.',
      tags: ['Angular', 'TypeScript', 'RTL'], category: 'angular',
      color1: '#10b981', color2: '#059669', emoji: '🌱',
      github: 'https://github.com/khaledessam2',
      live: 'https://angular-kohl-eight.vercel.app/'
    },
    {
      title: 'Movivel',
      desc: 'Responsive movies discovery website with cinematic dark design, search, and movie details.',
      tags: ['JavaScript', 'HTML', 'CSS', 'Responsive'], category: 'javascript',
      color1: '#dc2626', color2: '#b91c1c', emoji: '🎥',
      github: 'https://github.com/khaledessam2',
      live: 'https://movivel-with-javascript.vercel.app/'
    },
    {
      title: 'Amazon Clone',
      desc: 'Pixel-perfect Amazon homepage clone with navigation, hero banner, product grid, and footer.',
      tags: ['HTML', 'CSS'], category: 'html-css',
      color1: '#f97316', color2: '#f59e0b', emoji: '📦',
      github: 'https://github.com/khaledessam2',
      live: 'https://amazone-website-using-html-and-css.vercel.app/'
    }
  ];

  private filteredAll = computed(() => {
    const f = this.activeFilter();
    return f === 'all' ? this.allProjects : this.allProjects.filter(p => p.category === f);
  });

  totalPages = computed(() => Math.ceil(this.filteredAll().length / this.perPage));

  filtered = computed(() => {
    const page = this.currentPage();
    const start = (page - 1) * this.perPage;
    return this.filteredAll().slice(start, start + this.perPage);
  });

  pageNumbers = computed(() => {
    const total = this.totalPages();
    return Array.from({ length: total }, (_, i) => i + 1);
  });

  totalCount = computed(() => this.filteredAll().length);

  setFilter(id: string) {
    this.activeFilter.set(id);
    this.currentPage.set(1);
  }

  goToPage(page: number) {
    if (page < 1 || page > this.totalPages()) return;
    this.currentPage.set(page);
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
