import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-lang-switcher',
  standalone: true,
  template: `
    <div class="lang-switcher">
      <span class="en">English</span>
      <span class="divider">|</span>
      <span class="ar" (click)="toggleLang()">{{ lang() === 'en' ? 'عربي' : 'English' }}</span>
    </div>
  `,
  styles: [`
    :host { display: block; align-self: flex-start; }
    .lang-switcher {
      display: flex;
      align-items: center;
      gap: 5px;
      font-size: 12px;
      font-family: 'Readex Pro', sans-serif;
    }
    .en { color: #030033; }
    .divider { color: #8c8c8c; margin: 0 2px; }
    .ar { color: #606161; cursor: pointer; transition: opacity 0.2s; }
    .ar:hover { opacity: 0.7; }
  `]
})
export class LangSwitcherComponent {
  lang = signal<'en' | 'ar'>('en');

  toggleLang(): void {
    this.lang.update(current => current === 'en' ? 'ar' : 'en');
  }
}