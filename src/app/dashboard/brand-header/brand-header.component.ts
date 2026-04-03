import { Component } from '@angular/core';

@Component({
  selector: 'app-brand-header',
  standalone: true,
  template: `
    <div class="brand-header">
      <svg class="logo" viewBox="0 0 55 54" fill="none">
        <rect x="20.5" y="0" width="14" height="13" rx="3" fill="#0041CC"/>
        <rect x="0" y="20" width="12" height="14" rx="3" fill="#0041CC"/>
        <rect x="18.5" y="18" width="18" height="18" rx="4" fill="#0041cc"/>
        <rect x="37" y="20" width="18" height="18" rx="4" fill="#0041cc"/>
        <rect x="20.5" y="41" width="14" height="13" rx="3" fill="#0041CC"/>
        <rect x="0" y="36" width="12" height="12" rx="3" fill="#0041CC"/>
        <rect x="37" y="36" width="12" height="12" rx="3" fill="#0041CC"/>
        <rect x="18.5" y="36" width="18" height="18" rx="4" fill="#1d1d1d"/>
        <rect x="37" y="36" width="18" height="18" rx="4" fill="#0041CC"/>
      </svg>
      <h1 class="title">Welcome to Shaa' 🤍</h1>
    </div>
  `,
  styles: [`
    :host { display: block; }
    .brand-header {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 20px;
      width: 389px;
    }
    .logo {
      width: 55px;
      height: 54px;
    }
    .title {
      font-size: 21px;
      font-family: 'Readex Pro', sans-serif;
      color: #030033;
      font-weight: 500;
      margin: 0;
    }
  `]
})
export class BrandHeaderComponent {}