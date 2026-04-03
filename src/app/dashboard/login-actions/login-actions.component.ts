import { Component, output } from '@angular/core';

@Component({
  selector: 'app-login-actions',
  standalone: true,
  template: `
    <div class="actions">
      <button class="login-btn" (click)="onLogin()">
        Log in
      </button>
      <a class="support-link" (click)="onSupport()">
        Support
      </a>
    </div>
  `,
  styles: [`
    :host { display: block; }
    .actions {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 20px;
      width: 389px;
    }
    .login-btn {
      width: 100%;
      height: 50px;
      background: #030033;
      border: none;
      border-radius: 20px;
      color: #ffffff;
      font-family: 'Readex Pro', sans-serif;
      font-size: 14px;
      cursor: pointer;
      transition: opacity 0.2s, transform 0.1s;
    }
    .login-btn:hover {
      opacity: 0.9;
    }
    .login-btn:active {
      transform: scale(0.98);
    }
    .support-link {
      font-size: 14px;
      color: #030033;
      cursor: pointer;
      text-decoration: none;
      font-family: 'Readex Pro', sans-serif;
      transition: opacity 0.2s;
    }
    .support-link:hover {
      opacity: 0.7;
    }
  `]
})
export class LoginActionsComponent {
  loginClick = output<void>();
  supportClick = output<void>();

  onLogin(): void {
    this.loginClick.emit();
  }

  onSupport(): void {
    this.supportClick.emit();
  }
}