import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'app-password-field',
  standalone: true,
  template: `
    <div class="field-group">
      <label class="field-label">{{ label() }}</label>
      <div class="input-wrapper password-input">
        <input
          [type]="showPassword() ? 'text' : 'password'"
          [value]="value()"
          [placeholder]="placeholder()"
          readonly
        />
        <button class="eye-toggle" (click)="toggleVisibility()" type="button">
          @if (!showPassword()) {
            <svg width="18" height="14" viewBox="0 0 18 14" fill="none">
              <path d="M1 7C1 7 4 13 9 13C14 13 17 7 17 7C17 7 14 1 9 1C4 1 1 7 1 7Z" stroke="#606161" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <circle cx="9" cy="7" r="2.25" stroke="#606161" stroke-width="1.5"/>
              <line x1="2" y1="1" x2="16" y2="13" stroke="#606161" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
          } @else {
            <svg width="18" height="14" viewBox="0 0 18 14" fill="none">
              <path d="M1 7C1 7 4 13 9 13C14 13 17 7 17 7C17 7 14 1 9 1C4 1 1 7 1 7Z" stroke="#606161" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <circle cx="9" cy="7" r="2.25" stroke="#606161" stroke-width="1.5"/>
            </svg>
          }
        </button>
      </div>
    </div>
  `,
  styles: [`
    :host { display: block; }
    .field-group {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .field-label {
      font-size: 14px;
      color: #030033;
      font-weight: 500;
      font-family: 'Readex Pro', sans-serif;
    }
    .input-wrapper {
      height: 50px;
      border-radius: 20px;
      display: flex;
      align-items: center;
      padding: 0 16px;
      gap: 8px;
    }
    .password-input {
      background: #ffffff;
      border: 1.5px solid #e0e0e0;
      transition: border-color 0.2s;
    }
    .password-input:focus-within {
      border-color: #0041cc;
    }
    .input-wrapper input {
      border: none;
      background: transparent;
      font-family: 'Readex Pro', sans-serif;
      font-size: 12px;
      flex: 1;
      outline: none;
      color: #9fa6b2;
      width: 100%;
    }
    .eye-toggle {
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 24px;
      height: 24px;
      background: none;
      border: none;
      padding: 0;
      opacity: 0.5;
      transition: opacity 0.2s;
    }
    .eye-toggle:hover {
      opacity: 0.8;
    }
  `]
})
export class PasswordFieldComponent {
  label = input.required<string>();
  value = input<string>('');
  placeholder = input<string>('');

  showPassword = signal(false);

  toggleVisibility(): void {
    this.showPassword.update(v => !v);
  }
}