import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ScrollAnimateDirective } from '../../directives/scroll-animate.directive';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, ScrollAnimateDirective],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
  form = { name: '', email: '', subject: '', message: '' };
  sending = signal(false);
  sent = signal(false);
  error = signal(false);

  contactInfo = [
    { icon: '📧', label: 'Email', value: 'khaled@leanacademy.me', href: 'mailto:khaled@leanacademy.me' },
    { icon: '📍', label: 'Location', value: 'Cairo, Egypt', href: '#' },
    { icon: '🐙', label: 'GitHub', value: 'github.com/khaledessam2', href: 'https://github.com/khaledessam2' }
  ];

  async onSubmit() {
    if (!this.form.name || !this.form.email || !this.form.message) return;
    this.sending.set(true);
    this.error.set(false);
    await new Promise(r => setTimeout(r, 1600));
    this.sending.set(false);
    this.sent.set(true);
    this.form = { name: '', email: '', subject: '', message: '' };
  }

  reset() { this.sent.set(false); this.error.set(false); }
}
