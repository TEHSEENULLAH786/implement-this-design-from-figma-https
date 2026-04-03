import { Component, signal } from '@angular/core';
import { LoginFormComponent } from './login-form/login-form.component';
import { LoginActionsComponent } from './login-actions/login-actions.component';
import { LangSwitcherComponent } from './lang-switcher/lang-switcher.component';
import { BrandHeaderComponent } from './brand-header/brand-header.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [LoginFormComponent, LoginActionsComponent, LangSwitcherComponent, BrandHeaderComponent],
  template: `
    <div class="login-container">
      <app-lang-switcher />
      <app-brand-header />
      <app-login-form />
      <app-login-actions
        (loginClick)="handleLogin()"
        (supportClick)="handleSupport()"
      />
      <div class="success-message" @if="showSuccess()">
        <span class="success-icon">✓</span>
        <span>Welcome back!</span>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      min-height: 100vh;
      background: #f5f7fa;
      display: flex;
      justify-content: center;
      align-items: center;
      font-family: 'Readex Pro', sans-serif;
    }
    .login-container {
      width: 649px;
      max-width: 100%;
      min-height: 800px;
      background: #ffffff;
      border-radius: 30px;
      padding: 40px 60px 50px 60px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 32px;
    }
    @supports (width: min(100% - 40px, 649px)) {
      .login-container {
        width: min(100% - 40px, 649px);
      }
    }
    @media (max-width: 689px) {
      .login-container {
        padding: 30px 20px 40px 20px;
        gap: 24px;
        min-height: auto;
      }
    }
    .success-message {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px 24px;
      background: #e8f5e9;
      border-radius: 12px;
      color: #2e7d32;
      font-size: 14px;
      font-weight: 500;
      opacity: 0;
      transform: translateY(-10px);
      animation: fadeIn 0.3s ease forwards;
    }
    .success-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 20px;
      height: 20px;
      background: #4caf50;
      color: white;
      border-radius: 50%;
      font-size: 12px;
    }
    @@keyframes fadeIn {
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `]
})
export class DashboardComponent {
  showSuccess = signal(false);

  handleLogin(): void {
    this.showSuccess.set(true);
    setTimeout(() => {
      this.showSuccess.set(false);
    }, 3000);
  }

  handleSupport(): void {
    console.log('Support requested');
  }
}